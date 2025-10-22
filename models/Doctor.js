import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  birthDate: { type: Date },
  phone: { type: String },
  email: { type: String },
  note: { type: String },
  description: { type: String }, // Can be HTML if using a rich text editor

  image: { type: String }, // Path to uploaded image in /public/uploads/doctors

  experience: [{ type: String }],
  education: [{ type: String }],
  specialty: [{ type: String }],

  createdAt: { type: Date, default: Date.now },
});

const Doctor = mongoose.models.Doctor || mongoose.model('Doctor', doctorSchema);

export default Doctor;
