import { Router } from 'express'

const router = Router()

router.post('/chat', async (req, res) => {
  const message = req.body.message?.trim()
  if (!message) return res.status(400).json({ message: 'A message is required.' })
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      message: 'AI provider is not configured. Set OPENAI_API_KEY on the server to enable live AI responses.'
    })
  }
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'system', content: 'You are ALL IN AI, a helpful, concise technology assistant.' }, { role: 'user', content: message }]
      })
    })
    if (!response.ok) return res.status(502).json({ message: 'The AI provider returned an error.' })
    const data = await response.json()
    res.json({ response: data.choices?.[0]?.message?.content || 'The provider returned no response.' })
  } catch {
    res.status(502).json({ message: 'Could not contact the AI provider.' })
  }
})

export default router
