import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import User from '../models/User.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { message: 'Too many attempts. Try again later.' } })

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email }
}

function setSession(res, user) {
  const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d', issuer: 'all-in' })
  res.cookie('allin_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  })
}

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body
    if (!name?.trim() || !email?.trim()) return res.status(400).json({ message: 'Name and email are required.' })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' })
    if (typeof password !== 'string' || password.length < 10) return res.status(400).json({ message: 'Password must be at least 10 characters.' })
    if (await User.exists({ email: email.trim().toLowerCase() })) return res.status(409).json({ message: 'An account already exists for this email.' })
    const user = await User.create({ name: name.trim(), email: email.trim(), passwordHash: await bcrypt.hash(password, 12) })
    setSession(res, user)
    res.status(201).json({ user: publicUser(user) })
  } catch (error) { next(error) }
})

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' })
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash')
    if (!user || !(await user.verifyPassword(password))) return res.status(401).json({ message: 'Invalid email or password.' })
    setSession(res, user)
    res.json({ user: publicUser(user) })
  } catch (error) { next(error) }
})

router.get('/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }))

router.post('/logout', (_req, res) => {
  res.clearCookie('allin_session')
  res.status(204).end()
})

export default router
