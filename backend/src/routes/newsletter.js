import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../db.js'

const router = Router()
const schema = z.object({ email: z.string().trim().email().max(254) })

router.post('/subscribe', async (req, res) => {
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ message: 'Ingresá un correo electrónico válido.' })
  }

  const email = parsed.data.email.toLowerCase()
  try {
    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { active: true },
      create: { email },
    })
    return res.status(201).json({ message: '¡Gracias por suscribirte a Bellas Boutique!', subscriberId: subscriber.id })
  } catch (error) {
    console.error('Newsletter subscribe error:', error)
    return res.status(500).json({ message: 'No pudimos registrar tu correo. Intentá nuevamente.' })
  }
})

export default router
