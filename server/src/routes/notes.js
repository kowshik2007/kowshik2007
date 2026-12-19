import { Router } from 'express'
import Note from '../models/Note.js'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100)
    res.json({ notes })
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    if (!req.body.text?.trim()) return res.status(400).json({ message: 'Note text is required.' })
    const note = await Note.create({ user: req.user._id, text: req.body.text.trim() })
    res.status(201).json({ note })
  } catch (error) { next(error) }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    if (!deleted) return res.status(404).json({ message: 'Note not found.' })
    res.status(204).end()
  } catch (error) { next(error) }
})

export default router
