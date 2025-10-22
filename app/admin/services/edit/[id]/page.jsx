'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

export default function EditServicePage() {
  const { id } = useParams()
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [description, setDescription] = useState('')
  const [details, setDetails] = useState('')
  const [image, setImage] = useState(null)
  const [existingImage, setExistingImage] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
  //   fetch(`/api/services/${id}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       const service = data.service
  //       setTitle(service.title)
  //       setSubtitle(service.subtitle)
  //       setDescription(service.description)
  //       setDetails(service.details)
  //       setExistingImage(service.imageURL || '')
  //     })
  // }
  const fetchServices = async () => {
      try {
        const res = await fetch(`/api/services/${id}`) // or full URL in SSR
        const data = await res.json()
        console.log(data) 
        setTitle(data.service.title)
        setSubtitle(data.service.subtitle)
        setDescription(data.service.description)
        setDetails(data.service.details)
        setExistingImage(data.service.imageURL || '')        // <-- set state here
      } catch (error) {
        console.error('Failed to fetch services:', error)
      } finally {
        
      }
    }

    fetchServices()
  }
  , [id])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('title', title)
    formData.append('subtitle', subtitle)
    formData.append('description', description)
    formData.append('details', details)
    if (image) formData.append('imageURL', image)

    const res = await fetch(`/api/services/${id}`, {
      method: 'PUT',
      body: formData,
    })

    if (res.ok) {
      setSuccessMsg('Service updated successfully!')
      setTimeout(() => router.push('/admin/services'), 1500)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Service</h2>
      {successMsg && <p className="text-green-600 mb-3">{successMsg}</p>}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border mb-3"
        placeholder="Title"
      />
      <input
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        className="w-full p-2 border mb-3"
        placeholder="Subtitle"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 border mb-3"
        rows="6"
        placeholder="Content (HTML)"
      />
      <textarea
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        className="w-full p-2 border mb-3"
        rows="6"
        placeholder="Content (HTML)"
      />
      <div className="mb-3">
        {existingImage && (
          <img src={`/services/${existingImage}`} alt="Current" className="w-40 mb-2 rounded" />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full"
        />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Update</button>
    </form>
  )
}
