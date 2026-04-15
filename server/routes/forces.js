import { Router } from 'express'
import Force from '../models/Force.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

// GET /api/forces — public
router.get('/', async (req, res) => {
  try {
    const forces = await Force.find().sort({ createdAt: 1 })
    res.json(forces)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/forces/:slug — public
router.get('/:slug', async (req, res) => {
  try {
    const force = await Force.findOne({ slug: req.params.slug })
    if (!force) return res.status(404).json({ message: 'Not found' })
    res.json(force)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PUT /api/forces/:slug — admin only
router.put('/:slug', authMiddleware, async (req, res) => {
  try {
    const force = await Force.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: req.body },
      { new: true, runValidators: true }
    )
    if (!force) return res.status(404).json({ message: 'Not found' })
    res.json(force)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
