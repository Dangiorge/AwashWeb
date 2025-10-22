'use client'
import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import axios from 'axios'
import Image from 'next/image'

// const Editor = dynamic(() => import('@/components/Editor'), { ssr: false })
import { Editor } from '@tinymce/tinymce-react'


export default function EditDoctor() {
  const { id } = useParams()
  const router = useRouter()

  const [doctor, setDoctor] = useState(null)
  const [form, setForm] = useState({
    name: '',
    birthDate: '',
    phone: '',
    email: '',
    note: '',
    description: '',
    experience: [''],
    education: [''],
    specialty: [''],
    image: '',
  })
  const [newImage, setNewImage] = useState(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const fetchDoctor = async () => {
      const res = await axios.get(`/api/doctors/${id}`)
      const data = res.data
      setDoctor(data)
      setForm({
        ...data,
        birthDate: data.birthDate?.split('T')[0], // for input date
      })
    }
    fetchDoctor()
  }, [id])

  const handleArrayChange = (field, index, value) => {
    const updated = [...form[field]]
    updated[index] = value
    setForm(prev => ({ ...prev, [field]: updated }))
  }

  const addField = (field) => {
    setForm(prev => ({ ...prev, [field]: [...prev[field], ''] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    for (let key in form) {
      if (Array.isArray(form[key])) {
        formData.append(key, JSON.stringify(form[key]))
      } else {
        formData.append(key, form[key])
      }
    }
    if (newImage) {
      formData.append('image', newImage)
    }

    await axios.put(`/api/doctors/${id}`, formData)
    setSuccess(true)
  }
  const handleDelete = async (id) => {
  if (!confirm('Are you sure you want to delete this doctor?')) return;

  try {
    const res = await axios.delete(`/api/admin/doctors/delete/${id}`);
    alert(res.data.message);
    // Refresh the page or update state
  } catch (error) {
    console.error(error);
    alert(error.response?.data?.message || 'Delete failed');
  }
};

  if (!doctor) return <div>Loading...</div>

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Doctor</h2>
      {success && <p className="text-green-600 mb-2">Doctor updated successfully!</p>}

      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-4">
        {/* BASIC FIELDS */}
        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-2 border" />
        <input type="date" value={form.birthDate} onChange={e => setForm({ ...form, birthDate: e.target.value })} className="w-full p-2 border" />
        <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="w-full p-2 border" />
        <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full p-2 border" />
        <input value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} placeholder="Small Note" className="w-full p-2 border" />

        {/* IMAGE PREVIEW */}
        {form.image && (
          <div>
            <p>Current Image:</p>
            <Image src={`${form.image}`} alt="Doctor" width={150} height={150} />
          </div>
        )}
        <input type="file" onChange={e => setNewImage(e.target.files[0])} />

        {/* ARRAY FIELDS */}
        {['experience', 'education', 'specialty'].map(field => (
          <div key={field}>
            <p className="font-semibold">{field}</p>
            {form[field].map((val, i) => (
              <input key={i} value={val} onChange={e => handleArrayChange(field, i, e.target.value)} placeholder={`${field} #${i + 1}`} className="w-full p-2 border mb-1" />
            ))}
            <button type="button" onClick={() => addField(field)} className="text-blue-600 text-sm">+ Add more {field}</button>
          </div>
        ))}

        {/* DESCRIPTION */}
        {/* <Editor value={form.description} onChange={(val) => setForm({ ...form, description: val })} /> */}
            <Editor
                apiKey="lnzd439akzjpd9f7z4r22xvqfzhe0wg1n4wdj3su58m0ecss"
                init={{ height: 200, menubar: false }}
                value={form.description}
                onEditorChange={(val) => setForm({ ...form, description: val })}
            />

        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded mt-2">Update Doctor</button>
      </form>
    </div>
  )
}
