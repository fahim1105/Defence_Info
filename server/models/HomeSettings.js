import mongoose from 'mongoose'

const statSchema = new mongoose.Schema({
  label: String,
  value: Number,
  suffix: String,
  icon: String,
})

const wingSchema = new mongoose.Schema({
  slug: String,
  name: String,
  badge: String,
  intro: String,
  personnel: String,
  logoImg: String, // base64
})

const missionSchema = new mongoose.Schema({
  mission: String,
  country: String,
  year: String,
  troops: String,
})

const newsSchema = new mongoose.Schema({
  title: String,
  date: String,
  tag: String,
  icon: String,
})

const birSchema = new mongoose.Schema({
  name: String,
  rank: String,
  branch: String,
  action: String,
})

const timelineSchema = new mongoose.Schema({
  year: String,
  event: String,
})

const homeSettingsSchema = new mongoose.Schema(
  {
    heroHeadline: { type: String, default: 'Guardians of the Nation' },
    heroSubtitle: { type: String, default: 'বাংলাদেশের সামরিক ও আইনশৃঙ্খলা বাহিনীর র‍্যাংক, ইতিহাস ও বিস্তারিত তথ্য' },
    heroVideoEnabled: { type: Boolean, default: true },
    quickStats: [statSchema],
    wings: [wingSchema],
    unMissions: [missionSchema],
    latestNews: [newsSchema],
    birShreshtho: [birSchema],
    timeline: [timelineSchema],
  },
  { timestamps: true }
)

export default mongoose.model('HomeSettings', homeSettingsSchema)
