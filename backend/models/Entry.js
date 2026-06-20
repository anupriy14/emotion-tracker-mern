import mongoose from 'mongoose';

const entrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  content: {
    type: String,
    required: [true, 'Journal content is required'],
    trim: true,
  },
  mood: {
    type: String,
    enum: ['happy', 'sad', 'anxious', 'angry', 'calm', 'excited', 'neutral'],
    required: true,
  },
  moodScore: {
    type: Number, 
    min: 1,
    max: 10,
  },
  aiInsight: {
    type: String, 
    default: '',
  },
  tags: [String],
}, { timestamps: true });

export default mongoose.model('Entry', entrySchema);
