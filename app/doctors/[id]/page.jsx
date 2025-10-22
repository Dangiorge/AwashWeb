import { connectDB } from '@/lib/mongodb'
import Doctor from '@/models/Doctor'
import Image from 'next/image'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  await connectDB()
  const doctors = await Doctor.find({}, '_id')
  return doctors.map(doc => ({ id: doc._id.toString() }))
}

export default async function DoctorDetails({ params }) {
  await connectDB()
  const doctor = await Doctor.findById(params.id).lean()

  if (!doctor) return notFound()

  const {
    name,
    phone,
    email,
    birthDate,
    image,
    note,
    description,
    experience = [],
    education = [],
    specialty = [],
  } = doctor

  return (
    <div className="max-w-5xl my-30 mx-auto  bg-white rounded-xl shadow-xl overflow-hidden  md:flex">
      {/* Sidebar */}
      <aside className="md:w-1/3 bg-gray-50 p-6 flex flex-col items-center text-center">
        {image && (
          <Image
            src={`${image}`}
            alt={name}
            width={230}
            height={180}
            className="rounded-md object-cover border border-gray-300 shadow-md mb-4"
          />
        )}
        {note && <p className="text-2xl font-semibold text-gray-600 italic mt-1">{note}</p>}
        <div className="mt-4 space-y-1 text-lg text-gray-700">
          <p><strong>📞 Phone:</strong> {phone}</p>
          <p><strong>✉️ Email:</strong> {email}</p>
          <p><strong>🎂 Birth Date:</strong> {birthDate?.split('T')[0]}</p>
          {/* {console.log(birthDate)} */}
        </div>
      </aside>

      {/* Main Content */}
      <section className="md:w-2/3 p-6 space-y-6">
        <div className="font-bold text-3xl lg:text-5xl text-[#05a1ff]">
            {name}
        </div>
        {specialty.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">Specialties</h2>
            <ul className="list-disc list-inside text-gray-700">
              {specialty.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        )}

        {experience.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">Experience</h2>
            <ul className="list-disc list-inside text-gray-700">
              {experience.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">Education</h2>
            <ul className="list-disc list-inside text-gray-700">
              {education.map((ed, i) => <li key={i}>{ed}</li>)}
            </ul>
          </div>
        )}

        {description && (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-1 mb-2">Biography</h2>
            <div
              className="prose max-w-none text-gray-800"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
        )}
      </section>
    </div>
  )
}
