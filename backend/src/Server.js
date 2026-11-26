import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.js'
import newsletterRouter from './routes/newsletter.js'
import productsRouter from './routes/products.js'
import adminRouter from './routes/admin.js'
import ordersRouter from './routes/orders.js'

const app = express()
const port = Number(process.env.PORT || 4000)

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
app.use(express.json({ limit: '20kb' }))

app.get('/', (_req, res) => res.json({ name: 'Bellas Boutique API', version: '1.0.0' }))
app.use('/api/health', healthRouter)
app.use('/api/newsletter', newsletterRouter)
app.use('/api/admin', adminRouter)
app.use('/api/products', productsRouter)
app.use('/api/orders', ordersRouter)

app.use((_req, res) => res.status(404).json({ message: 'Ruta no encontrada.' }))

app.listen(port, () => console.log(`Bellas Boutique API escuchando en http://localhost:${port}`))
