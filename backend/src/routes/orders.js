import { Router } from 'express'
import { prisma } from '../db.js'

const router = Router()
const SHIPPING_FEE = 2500
const allowedPayments = ['SIMULATED_CARD', 'SIMULATED_TRANSFER', 'CASH_ON_DELIVERY']

router.post('/', async (req, res) => {
  const { customer, shippingAddress, paymentMethod, items } = req.body || {}

  if (!customer?.name?.trim() || !customer?.email?.trim() || !customer?.phone?.trim() ||
      !shippingAddress?.address?.trim() || !shippingAddress?.province?.trim() ||
      !shippingAddress?.canton?.trim() || !allowedPayments.includes(paymentMethod) ||
      !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Completá los datos de cliente, entrega y productos.' })
  }

  const normalizedItems = items.map(item => ({
    productId: Number(item.productId),
    size: String(item.size || '').trim(),
    quantity: Number(item.quantity),
  }))
  if (normalizedItems.some(item => !Number.isInteger(item.productId) || item.productId <= 0 ||
      !item.size || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20)) {
    return res.status(400).json({ message: 'Hay productos o cantidades inválidas en el pedido.' })
  }

  try {
    const result = await prisma.$transaction(async tx => {
      let subtotal = 0
      const orderItems = []

      for (const item of normalizedItems) {
        const product = await tx.product.findFirst({
          where: { id: item.productId, active: true },
          include: { variants: true },
        })
        if (!product) throw new Error(`PRODUCT_NOT_FOUND:${item.productId}`)

        const matchingVariants = product.variants.filter(v => v.size === item.size)
        const available = matchingVariants.reduce((sum, v) => sum + v.stock, 0)
        if (!matchingVariants.length || available < item.quantity) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}:${item.size}:${available}`)
        }

        // Consume stock from the matching size variants, one by one if needed.
        let remaining = item.quantity
        for (const variant of matchingVariants) {
          if (remaining <= 0) break
          const consume = Math.min(remaining, variant.stock)
          if (consume > 0) {
            const updated = await tx.productVariant.updateMany({
              where: { id: variant.id, stock: { gte: consume } },
              data: { stock: { decrement: consume } },
            })
            if (updated.count !== 1) throw new Error(`INSUFFICIENT_STOCK:${product.name}:${item.size}:0`)
            remaining -= consume
          }
        }
        if (remaining > 0) throw new Error(`INSUFFICIENT_STOCK:${product.name}:${item.size}:0`)

        const lineTotal = product.price * item.quantity
        subtotal += lineTotal
        orderItems.push({
          productId: product.id,
          productName: product.name,
          size: item.size,
          quantity: item.quantity,
          unitPrice: product.price,
          lineTotal,
        })
      }

      const total = subtotal + SHIPPING_FEE
      const orderNumber = `BB-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
      const order = await tx.order.create({
        data: {
          orderNumber,
          customerName: customer.name.trim(),
          customerEmail: customer.email.trim().toLowerCase(),
          customerPhone: customer.phone.trim(),
          shippingAddress: shippingAddress.address.trim(),
          shippingProvince: shippingAddress.province.trim(),
          shippingCanton: shippingAddress.canton.trim(),
          shippingNotes: shippingAddress.notes?.trim() || null,
          paymentMethod,
          subtotal,
          shipping: SHIPPING_FEE,
          total,
          status: 'PENDING',
          items: { create: orderItems },
        },
        include: { items: true },
      })
      return order
    })

    res.status(201).json({ message: 'Pedido registrado correctamente.', orderNumber: result.orderNumber, subtotal: result.subtotal, shipping: result.shipping, total: result.total, status: result.status })
  } catch (error) {
    if (error.message.startsWith('PRODUCT_NOT_FOUND:')) return res.status(409).json({ message: 'Uno de los productos ya no está disponible. Actualizá el carrito.' })
    if (error.message.startsWith('INSUFFICIENT_STOCK:')) {
      const [, name, size, available] = error.message.split(':')
      return res.status(409).json({ message: `Stock insuficiente para ${name} (talla ${size}). Disponibles: ${available}.` })
    }
    console.error('Order create error:', error)
    res.status(500).json({ message: 'No pudimos registrar el pedido.' })
  }
})

export default router
