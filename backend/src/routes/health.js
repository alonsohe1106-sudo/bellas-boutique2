import { Router } from 'express'
import { prisma } from '../db.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'ok', api: 'Bellas Boutique API', database: 'connected' })
  } catch {
    res.status(503).json({ status: 'error', api: 'Bellas Boutique API', database: 'disconnected' })
  }
})

export default router
