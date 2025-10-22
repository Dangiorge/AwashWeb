"use client";

export default function HistoryPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-20 space-y-16">
      {/* Hero Title */}
      <section className="text-center">
        <h1 className="lg:text-6xl text-4xl  font-bold text-gray-800 mb-10">
          How Awash General Hospital Was Founded
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-xl">
          Awash General Hospital was established under Awash General PLC with a clear mission: to bring modern, accessible, and compassionate healthcare to the heart of our community.
        </p>
      </section>

      {/* Founding Story Section */}
      <section className="space-y-6 text-gray-700 text-lg">
        <h2 className="text-2xl font-semibold text-blue-800">Our Beginnings</h2>
        <p>
          Awash General PLC was formed by a collective of dedicated professionals, entrepreneurs, and medical experts who shared a unified vision: to build a hospital that puts patients first, supports innovation, and operates with integrity.
        </p>
        <p>
          The idea for Awash General Hospital began as a collaborative effort among like-minded individuals who recognized the growing demand for quality medical services in the region. After months of planning and investment, the vision became a reality.
        </p>
        <p>
          Officially established just 9 months ago, the company has grown into a promising institution, already making an impact through its state-of-the-art facilities and commitment to excellence in patient care.
        </p>
      </section>

      {/* Founders/Shareholders Section */}
      <section className="space-y-6 text-gray-700 text-lg">
        <h2 className="text-2xl font-semibold text-blue-800">Our Founders & Shareholders</h2>
        <p>
          Awash General PLC is composed of multiple shareholders, each contributing unique expertise from a wide range of backgrounds including medicine, business, engineering, and public service.
        </p>
        <p>
          While the company operates under a unified management structure, our founding group believes in shared governance, transparency, and a strong ethical foundation. Together, they are guiding the hospital toward becoming a national benchmark in health service delivery.
        </p>
        <p>
          The names and roles of each individual founder are not listed here, but their collective commitment is evident in the care, quality, and professionalism found throughout Awash General Hospital.
        </p>
      </section>
    </main>
  );
}
