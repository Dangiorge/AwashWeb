import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Service from '@/models/Service'

export async function POST(req) {
  const formData = await req.formData()
  const title = formData.get('title')
  const subtitle = formData.get('subtitle')
  const description = formData.get('description')
  const details = formData.get('details')
  const file = formData.get('image')

  console.log(formData)
  await connectDB()

  let imageUrl = ''

  if (file && typeof file === 'object') {
    const buffer = Buffer.from(await file.arrayBuffer())
    const filename = Date.now() + '-' + file.name.replace(/\s+/g, '_')
    const uploadDir = path.join(process.cwd(), 'public', 'services')
    await mkdir(uploadDir, { recursive: true })
    const filePath = path.join(uploadDir, filename)
    await writeFile(filePath, buffer)
    imageUrl = `/services/${filename}`
  }

  const service = await Service.create({ title, subtitle, description, imageUrl, details })
  return NextResponse.json({ success: true, service }, { status: 201 })
}

export async function GET() {
  await connectDB()
  const services = await Service.find()
  return NextResponse.json({ services })
}
