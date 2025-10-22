
import { connectDB } from '@/lib/mongodb'
import Service from '@/models/Service'
import { NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { existsSync } from 'fs'
import mongoose from 'mongoose'

export async function GET(req, { params }) {
  const { id } = params

  // ✅ Check if valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ message: 'Invalid service ID' }, { status: 400 })
  }

  try {
    await connectDB()
    const service = await Service.findById(id)

    if (!service) {
      return NextResponse.json({ message: 'Service not found' }, { status: 404 })
    }

    return NextResponse.json({ service })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function PUT(req, { params }) {
  await connectDB()

  const formData = await req.formData()
  const title = formData.get('title')
  const subtitle = formData.get('subtitle')
  const description = formData.get('description')
  const details = formData.get('details')
  const file = formData.get('imageUrl')

  console.log(formData)
  
  let filename = null

  if (file && typeof file === 'object') {
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const uploadDir = path.join(process.cwd(), 'public', 'services')

    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true })
    }

    filename = Date.now() + '-' + file.name.replace(/\s+/g, '_')
    const filePath = path.join(uploadDir, filename)

    await writeFile(filePath, buffer)
  }

  const updateData = {
    title,
    subtitle,
    description,
    details
  }

  if (filename) {
    updateData.image = filename
  }

  try {
    const updated = await Service.findByIdAndUpdate(params.id, updateData, { new: true })
    return NextResponse.json({ message: 'Service updated', updated })
  } catch (error) {
    return NextResponse.json({ message: 'Error updating service' }, { status: 500 })
  }
}


export async function DELETE(req, { params }) {
  await connectDB()

  try {
    await Service.findByIdAndDelete(params.id)
    return NextResponse.json({ message: 'Service deleted' })
  } catch (error) {
    return NextResponse.json({ message: 'Error deleting service' }, { status: 500 })
  }
}
