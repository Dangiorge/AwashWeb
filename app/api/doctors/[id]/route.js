// // app/api/doctors/[id]/route.js

import path from 'path';
import { writeFile, mkdir, unlink } from 'fs/promises';
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Doctor from '@/models/Doctor';
import mongoose from 'mongoose';

export async function GET(req, { params }) {
  try {
    await connectDB();
    // console.log(params)
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const doctor = await Doctor.findById(id);
    if (!doctor) return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    // console.log(doctor)
    return NextResponse.json(doctor);
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await connectDB();
    const { id } = params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const formData = await req.formData();

    const name = formData.get('name');
    const birthDate = formData.get('birthDate');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const note = formData.get('note');
    const description = formData.get('description');

    const experience = JSON.parse(formData.get('experience') || '[]');
    const education = JSON.parse(formData.get('education') || '[]');
    const specialty = JSON.parse(formData.get('specialty') || '[]');

    const file = formData.get('image');
    let imagePath = null;

    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploadDir = path.join(process.cwd(), 'public/uploads/doctors');
      await mkdir(uploadDir, { recursive: true });

      const fileName = `${Date.now()}-${file.name}`;
      imagePath = `/uploads/doctors/${fileName}`;
      const fullPath = path.join(uploadDir, fileName);

      await writeFile(fullPath, buffer);
    }

    const updatedData = {
      name,
      birthDate,
      phone,
      email,
      note,
      description,
      experience,
      education,
      specialty,
    };

    if (imagePath) {
      updatedData.image = imagePath;
    }

    const updated = await Doctor.findByIdAndUpdate(id, updatedData, { new: true });

    if (!updated) return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });

    return NextResponse.json({ success: true, message: 'Doctor updated successfully' });
  } catch (err) {
    console.error('Error updating doctor:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const { id } = params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const doctor = await Doctor.findByIdAndDelete(id);
    if (!doctor) return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });

    // Optionally delete old image file from disk
    if (doctor.image) {
      const filePath = path.join(process.cwd(), 'public', doctor.image);
      await unlink(filePath).catch(() => {});
    }

    return NextResponse.json({ success: true, message: 'Doctor deleted successfully' });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
// import { writeFile, mkdir } from 'fs/promises';
// import path from 'path';
// import { connectDB } from '@/lib/mongodb';
// import Doctor from '@/models/Doctor';

// export async function PUT(req, { params }) {
//   try {
//     await connectDB();

//     const formData = await req.formData();
//     const id = params.id;

//     const name = formData.get('name');
//     const specialty = formData.getAll('specialty');
//     const education = formData.getAll('education');
//     const experience = formData.getAll('experience');
//     const note = formData.get('note');
//     const description = formData.get('description');

//     let imageUrl;

//     const file = formData.get('image');
//     if (file && file.name) {
//       const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'doctors');
//       await mkdir(uploadDir, { recursive: true });
//       const filePath = path.join(uploadDir, file.name);
//       const bytes = await file.arrayBuffer();
//       await writeFile(filePath, Buffer.from(bytes));
//       imageUrl = `/uploads/doctors/${file.name}`;
//     }

//     // Find existing doctor to keep old image if no new one
//     const existingDoctor = await Doctor.findById(id);

//     await Doctor.findByIdAndUpdate(id, {
//       name,
//       specialty,
//       education,
//       experience,
//       note,
//       description,
//       image: imageUrl || existingDoctor.image
//     });

//     return new Response(JSON.stringify({ success: true }), { status: 200 });

//   } catch (error) {
//     console.error(error);
//     return new Response(JSON.stringify({ error: 'Failed to update doctor' }), { status: 500 });
//   }
// }
