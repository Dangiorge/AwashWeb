"use client";
import { useState, useEffect } from "react";
import { Editor } from "@tinymce/tinymce-react";
import axios from "axios";
import { DoctorsCard } from "@/app/componets/DoctorsCard";
// import { authOptions } from "@/app/api/auth/[...nextauth]/route";
// import dynamic from 'next/dynamic'

// const Editor = dynamic(() => import('@tinymce/tinymce-react'), { ssr: false })

export default  function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    phone: "",
    email: "",
    experience: [""],
    education: [""],
    specialty: [""],
    note: "",
    description: "",
    image: null,
  });
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  async function fetchDoctors() {
    const res = await fetch("/api/doctors");
    const data = await res.json();
    setDoctors(data || []);
    console.log(data);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArrayChange = (index, field, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  const addField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      if (Array.isArray(formData[key])) {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    }

    try {
      await axios.post("/api/doctors", data);
      setSuccessMsg("Doctor added successfully!");
      fetchDoctors();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this doctor?",
    );
    if (!confirm) return;

    try {
      await axios.delete(`/api/doctors/${id}`);
      fetchDoctors();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      {successMsg && (
        <div className="bg-green-100 text-green-700 p-2 rounded">
          {successMsg}
        </div>
      )}

      <h2 className="text-xl font-bold mb-4">Add New Doctor</h2>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10"
      >
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2"
        />
        <input
          name="birthdate"
          type="date"
          value={formData.birthdate}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="border p-2"
        />
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2"
        />
        <textarea
          name="note"
          value={formData.note}
          onChange={handleChange}
          placeholder="Small Note"
          className="border p-2 md:col-span-2"
        />
        <input
          type="file"
          onChange={(e) =>
            setFormData({ ...formData, image: e.target.files[0] })
          }
          className="md:col-span-2"
        />

        {/* Array Fields */}
        {["experience", "education", "specialty"].map((field) => (
          <div key={field} className="md:col-span-2">
            <label className="font-bold">
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            {formData[field].map((item, index) => (
              <input
                key={index}
                className="border p-2 w-full mt-1"
                value={item}
                onChange={(e) =>
                  handleArrayChange(index, field, e.target.value)
                }
              />
            ))}
            <button
              type="button"
              onClick={() => addField(field)}
              className="text-blue-600 text-sm mt-1"
            >
              + Add More
            </button>
          </div>
        ))}

        {/* Rich Text Editor */}
        <div className="md:col-span-2">
          <label className="font-bold">Full Description</label>
          <Editor
            apiKey="lnzd439akzjpd9f7z4r22xvqfzhe0wg1n4wdj3su58m0ecss"
            init={{ height: 200, menubar: false }}
            value={formData.description}
            onEditorChange={(content) =>
              setFormData({ ...formData, description: content })
            }
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded md:col-span-2"
        >
          Submit
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4">Doctors List</h2>
      <div className="grid grid-cols-1 min-h-[725px] px-30 md:grid-cols-2 lg:grid-cols-2 gap-6 xl:grid-cols-2 ">
        {doctors.map((doc, index )=> (
          <DoctorsCard doc={doc} user={true} handleDelete={handleDelete} key={index} />
        ))}
      </div>
    </div>
  );
}
