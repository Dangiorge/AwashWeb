// app/api/doctors/route.js

import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import Doctor from '@/models/Doctor';
import { connectDB } from '@/lib/mongodb';
import { Console } from 'console';

export async function POST(req) {
  try {
    await connectDB();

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

    let filePath = null;
    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), 'public/uploads/doctors');
      await mkdir(uploadDir, { recursive: true });

      const fileName = `${Date.now()}-${file.name}`;
      filePath = `/uploads/doctors/${fileName}`;
      const fullPath = path.join(uploadDir, fileName);

      await writeFile(fullPath, buffer);
    }

    const newDoctor = new Doctor({
      name,
      birthDate,
      phone,
      email,
      note,
      description,
      image: filePath,
      experience,
      education,
      specialty,
    });

    await newDoctor.save();

    return NextResponse.json({ success: true, message: 'Doctor added successfully' });
  } catch (error) {
    console.error('Error saving doctor:', error);
    return NextResponse.json({ success: false, message: 'Failed to add doctor' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const doctors = await Doctor.find()
    // console.log(doctors)
    return NextResponse.json(doctors);
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch doctors' }, { status: 500 });
  }
}
