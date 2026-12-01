import mongoose from 'mongoose';

const cardSchema = new mongoose.Schema({
  ownerKeyHash: { type: String, required: true, select: false, index: true },
  recipient: { type: String, required: true, trim: true, maxlength: 80 },
  sender: { type: String, trim: true, maxlength: 80, default: '' },
  title: { type: String, trim: true, maxlength: 100, default: '' },
  message: { type: String, required: true, trim: true, maxlength: 1200 },
  occasion: { type: String, required: true, enum: ['Birthday', 'Anniversary', 'Friendship', 'Festivals', 'Congratulations', 'Thank You', "Valentine's Day", 'Graduation', 'Good Luck', 'Custom'] },
  template: { type: String, required: true },
  theme: { type: String, default: 'lavender' },
  font: { type: String, default: 'serif' },
  fontSize: { type: Number, min: 14, max: 30, default: 20 },
  alignment: { type: String, enum: ['left', 'center', 'right'], default: 'center' },
  animation: { type: String, default: 'confetti' }
}, { timestamps: true });

export default mongoose.model('Card', cardSchema);
