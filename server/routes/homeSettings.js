import { Router } from 'express'
import HomeSettings from '../models/HomeSettings.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

// GET /api/home — public
router.get('/', async (req, res) => {
  try {
    let settings = await HomeSettings.findOne()
    if (!settings) return res.status(404).json({ message: 'Not seeded yet' })
    res.json(settings)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PUT /api/home — admin only (full replace)
router.put('/', authMiddleware, async (req, res) => {
  try {
    let settings = await HomeSettings.findOne()
    if (!settings) {
      settings = new HomeSettings(req.body)
    } else {
      Object.assign(settings, req.body)
      settings.markModified('quickStats')
      settings.markModified('wings')
      settings.markModified('unMissions')
      settings.markModified('latestNews')
      settings.markModified('birShreshtho')
      settings.markModified('timeline')
    }
    await settings.save()
    res.json(settings)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
