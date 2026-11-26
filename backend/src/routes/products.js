import { Router } from 'express'
import { prisma } from '../db.js'
import { requireAdmin } from '../admin-auth.js'

const router = Router()

// Obtener todos los productos activos (público)
router.get('/', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: { active: true },
      include: {
        images: true,
        variants: true
      }
    })

    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al obtener productos' })
  }
})

// Obtener un producto por slug (público)
router.get('/:slug', async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: {
        images: true,
        variants: true
      }
    })

    if (!product || !product.active) {
      return res.status(404).json({ error: 'Producto no encontrado' })
    }

    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al obtener producto' })
  }
})

// Crear producto (requiere autenticación de administrador)
router.post('/', requireAdmin, async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      price,
      category,
      images,
      variants
    } = req.body

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price,
        category,
        images: {
          create: images?.map(image => ({
            url: image.url,
            alt: image.alt
          })) || []
        },
        variants: {
          create: variants?.map(variant => ({
            color: variant.color,
            size: variant.size,
            stock: variant.stock
          })) || []
        }
      },
      include: {
        images: true,
        variants: true
      }
    })

    res.status(201).json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al crear producto' })
  }
})

// Editar producto (requiere autenticación de administrador)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id)

    const {
      name,
      slug,
      description,
      price,
      category,
      images,
      variants
    } = req.body

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        slug,
        description,
        price,
        category,

        ...(images && {
          images: {
            deleteMany: {},
            create: images.map(image => ({
              url: image.url,
              alt: image.alt
            }))
          }
        }),

        ...(variants && {
          variants: {
            deleteMany: {},
            create: variants.map(variant => ({
              color: variant.color,
              size: variant.size,
              stock: variant.stock
            }))
          }
        })
      },
      include: {
        images: true,
        variants: true
      }
    })

    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al actualizar producto' })
  }
})

// Eliminar producto (requiere autenticación de administrador)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id)

    const product = await prisma.product.update({
      where: { id },
      data: {
        active: false
      }
    })

    res.json({
      message: 'Producto desactivado correctamente',
      product
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error al eliminar producto' })
  }
})

export default router