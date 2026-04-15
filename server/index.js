import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import forcesRoutes from './routes/forces.js'
import homeSettingsRoutes from './routes/homeSettings.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '50mb' })) // 50mb for base64 images/video

app.use('/api/auth', authRoutes)
app.use('/api/forces', forcesRoutes)
app.use('/api/home', homeSettingsRoutes)

app.get('/api/health', (_, res) => res.json({ status: 'ok' }))

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected')
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`))
  })
  .catch((err) => { console.error('MongoDB error:', err); process.exit(1) })
