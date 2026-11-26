import crypto from 'node:crypto'

const SECRET = process.env.ADMIN_TOKEN_SECRET

function tokenSignature(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url')
}

export function createAdminToken(username) {
  const payload = Buffer.from(JSON.stringify({ sub: username, exp: Date.now() + 8 * 60 * 60 * 1000 })).toString('base64url')
  return `${payload}.${tokenSignature(payload)}`
}

export function requireAdmin(req, res, next) {
  if (!SECRET) return res.status(503).json({ message: 'La autenticación de administrador no está configurada.' })
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return res.status(401).json({ message: 'Sesión requerida. Iniciá sesión como administrador.' })
  const expected = tokenSignature(payload)
  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(401).json({ message: 'Sesión inválida. Iniciá sesión nuevamente.' })
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString())
    if (!data.sub || data.exp < Date.now()) return res.status(401).json({ message: 'Tu sesión expiró. Iniciá sesión nuevamente.' })
    req.admin = { username: data.sub }
    next()
  } catch {
    return res.status(401).json({ message: 'Token inválido.' })
  }
}
