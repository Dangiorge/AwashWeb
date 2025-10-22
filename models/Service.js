import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  description: String,
  imageUrl: String,
  details: String,
}, { timestamps: true });

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);
