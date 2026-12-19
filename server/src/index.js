import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import authRouter from './routes/auth.js'
import notesRouter from './routes/notes.js'
import aiRouter from './routes/ai.js'
import { requireAuth } from './middleware/auth.js'

const app = express()
const port = process.env.PORT || 5000
const origin = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(helmet())
if (process.env.NODE_ENV !== 'production') app.use(cors({ origin, credentials: true }))
app.use(express.json({ limit: '100kb' }))
app.use(cookieParser())
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 150, standardHeaders: 'draft-7', legacyHeaders: false }))

app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }))
app.use('/api/auth', authRouter)
app.use('/api/notes', requireAuth, notesRouter)
app.use('/api/ai', requireAuth, aiRouter)

app.use((error, _req, res, _next) => {
  console.error(error)
  res.status(error.status || 500).json({ message: error.status ? error.message : 'Internal server error' })
})

async function start() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required')
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('MongoDB connected')

  if (process.env.NODE_ENV === 'production') {
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist')
    app.use(express.static(root))
    app.get('*splat', (_req, res) => res.sendFile(path.join(root, 'index.html')))
  }

  app.listen(port, () => console.log(`ALL IN API listening on http://localhost:${port}`))
}

start().catch(error => {
  console.error(error.message)
  process.exit(1)
})
