'use client';


import HtmlEditor from '@/app/componets/Editor';
import Link from 'next/link';
// import TiptapEditor from '../componets/Editor';
import { useEffect, useState } from 'react';
// import Editor from '@/components/Editor';

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function AdminServicesPage() {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [details, setDetails] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true)
  const [services,setServices] =useState([])

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services') // or full URL in SSR
        const data = await res.json()
        setServices(data.services)              // <-- set state here
      } catch (error) {
        console.error('Failed to fetch services:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])


 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('subtitle', subtitle);
    formData.append('description', description);
    formData.append('details', details);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    const res = await fetch('/api/services', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      setTitle('');
      setSubtitle('');
      setDescription('');
      setDetails('');
      setImageFile(null);
      setMessage('✅ Service added successfully!');
    } else {
      setMessage('❌ Failed to add service.');
    }
  };
  const [expandedId, setExpandedId] = useState(null);
    const toggleExpanded = (id) => {
      setExpandedId(expandedId === id ? null : id);
    };

  return (
    <div className="">
      <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">Add New Service</h2>
          
          {message && (
            <div className="mb-4 text-green-600 font-semibold">{message}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
            <input
              type="text"
              placeholder="Title"
              className="w-full border px-4 py-2 rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Subtitle"
              className="w-full border px-4 py-2 rounded"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="w-full"
            />
            
            {/* <Editor value={description} onChange={setDescription} /> */}
            {/* <TiptapEditor content={description} onChange={setDescription} /> */}
            <HtmlEditor title="Description (HTML)" value={description} onChange={setDescription} />
            <HtmlEditor title="Details (HTML)" value={details} onChange={setDetails} />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Save Service
            </button>
          </form>
        </div>
        <section className="pb-16 pt-5 px-4 space-y-10 max-w-7xl mx-auto">
      {services.map((service, idx) => {
        const reversed = idx % 2 !== 0;
        const isExpanded = expandedId === service.id;
        return (
          <AnimatedServiceCard
            key={service.id}
            service={service}
            reversed={reversed}
            isExpanded={isExpanded}
            onToggle={() => toggleExpanded(service.id)}
          />
        );
      })}
    </section>
    </div>
    
  );
}


function AnimatedServiceCard({ service, reversed, isExpanded, onToggle }) {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });
  const slideFrom = reversed ? 100 : -100;
  const [message, setMessage] = useState('')
  const handleDelete = async (id) => {
      // const confirmed = confirm('Are you sure you want to delete this service?')
      // if (!confirmed) return
      const res = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        setMessage('✅ Service Deleted successfully!');

      }
    }
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: slideFrom }}
      animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : slideFrom }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`space-y-3 bg-gray-5 lg:p-10 p-5 shadow-xl ${
        reversed ? " bg-[#006bff] text-white" : ""
      }`}
    >
      {/* IMAGE + TEXT ROW */}
     {message && (
            <div className="mb-4 text-green-600 font-semibold">{message}</div>
          )}

      <div
        className={`flex flex-col lg:flex-row ${
          reversed ? "lg:flex-row-reverse  text-white" : ""
        } items-start gap-8`}
      >
        <img
          src={service.imageUrl}
          alt={service.title}
          className="w-full lg:w-1/2 h-64 object-cover rounded- shadow-md"
        />

        <div className="w-full lg:w-1/2 relative">
        <div className="flex items-center gap-4">
              <Link
                href={`/admin/services/edit/${service._id}`}
                className="text-blue-500 hover:underline"
              >
                Edit
              </Link>
              
              <button
                onClick={()=> handleDelete(service._id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          <h3
            className={`text-xl text-[#05a1ff] ${
              reversed ? " text-white" : ""
            } font-semibold mb-1`}
          >
            {service.subtitle}
          </h3>
          <h2 className="text-3xl font-bold mb-4">{service.title}</h2>

          <div
            className={`prose prose-blue max-w-none overflow-hidden transition-all duration-300 ${
              isExpanded ? "max-h-full" : "max-h-[120px] lg:max-h-[160px]"
            }`}
            dangerouslySetInnerHTML={{ __html: service.description }}
          />

          {!isExpanded && (
            <div className="absolute bottom-0 left-0 right-0 h-16  pointer-events-none" />
          )}

          <button
            onClick={onToggle}
            className={`mt-4 text-[#05a1ff] font-medium underline hover:text-[#006bff] ${
              reversed
                ? "lg:flex-row-reverse hover:text-gray-200  text-white"
                : ""
            } `}
          >
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>

      {/* FULL-WIDTH DETAILS SECTION */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "linear" }}
            className="  max-w-none  0  "
          >
            <div dangerouslySetInnerHTML={{ __html: service.details }} />
          </motion.div>
          
        )}
      </AnimatePresence>
    </motion.div>
  );
}
