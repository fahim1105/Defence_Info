import { Router } from 'express'
import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

const router = Router()

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    const admin = await Admin.findOne({ username })
    if (!admin) return res.status(401).json({ message: 'ভুল ইউজারনেম বা পাসওয়ার্ড' })

    const ok = await admin.comparePassword(password)
    if (!ok) return res.status(401).json({ message: 'ভুল ইউজারনেম বা পাসওয়ার্ড' })

    const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    })
    res.json({ token })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
