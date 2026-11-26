import { Router } from 'express'
import crypto from 'node:crypto'
import { createAdminToken } from '../admin-auth.js'

const router = Router()

function safeEqual(a, b) {
  const left = Buffer.from(String(a ?? ''))
  const right = Buffer.from(String(b ?? ''))
  return left.length === right.length && crypto.timingSafeEqual(left, right)
}

router.post('/login', (req, res) => {
  const { username, password } = req.body || {}
  const configuredUser = process.env.ADMIN_USERNAME
  const configuredPassword = process.env.ADMIN_PASSWORD
  if (!configuredUser || !configuredPassword || !process.env.ADMIN_TOKEN_SECRET) {
    return res.status(503).json({ message: 'Falta configurar las credenciales del administrador en el archivo .env del backend.' })
  }
  if (!safeEqual(username, configuredUser) || !safeEqual(password, configuredPassword)) {
    return res.status(401).json({ message: 'Usuario o contraseña incorrectos.' })
  }
  res.json({ token: createAdminToken(configuredUser), expiresIn: 28800, username: configuredUser })
})

export default router
