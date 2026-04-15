import mongoose from 'mongoose'

const rankSchema = new mongoose.Schema({
  title: String,
  en: String,
  grade: String,
  insignia: String,
  insigniaImg: String,
  category: { type: String, default: 'officer' },
})

const forceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    shortName: String,
    color: String,
    badge: String,
    description: String,
    founded: String,
    motto: String,
    headquarters: String,
    ranks: [rankSchema],
    stats: {
      personnel: { type: Number, default: 0 },
      units: { type: Number, default: 0 },
      divisions: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
)

export default mongoose.model('Force', forceSchema)
