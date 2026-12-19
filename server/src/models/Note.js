import mongoose from 'mongoose'

const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  text: { type: String, required: true, trim: true, maxlength: 1000 }
}, { timestamps: true })

export default mongoose.model('Note', noteSchema)
