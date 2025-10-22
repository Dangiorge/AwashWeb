"use client";

const articles = [
  {
    title: "Free Heart Screening This Week",
    subtitle: "Join us for a free community heart checkup by top cardiologists.",
    image: "/image/news/orthopedic.jpg",
    link: "#",
    size: "large",
  },
  {
    title: "New MRI Machine Installed",
    subtitle: "Faster, clearer imaging now available in our radiology wing.",
    image: "/image/news/sergery.jpg",
    link: "#",
    size: "small",
  },
  {
    title: "How to Spot a Stroke Early",
    subtitle: "Learn the key symptoms and act quickly to save lives.",
    image: "/image/news/sergical.jpg",
    link: "#",
    size: "tall",
  },
  {
    title: "Nutrition Tips for Recovery",
    subtitle: "Eating well can help speed up your healing journey.",
    image: "/image/news/orthopedic.jpg",
    link: "#",
    size: "small",
  },
  {
    title: "Meet Our New Pediatricians",
    subtitle: "Welcoming compassionate specialists for children's care.",
    image: "/image/news/sergical.jpg",
    link: "#",
    size: "medium",
  },
 
];

function NewsSection() {
  return (
    <section className="py-14 px-4">
      <h2 className="lg:text-6xl text-4xl font-bold text-left lg:pl-20 pl-5 mb-10">Latest News & Articles</h2>
      <h2 className="lg:text-4xl text-2xl text-gray-500 text-left lg:pl-20 pl-5 mb-20">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus, quidem.</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
        {articles.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            className={`relative group rounded-2xl overflow-hidden shadow-lg ${
              item.size === "large"
                ? "lg:col-span-2 lg:row-span-3"
                : item.size === "medium"
                ? "lg:col-span-2"
                : item.size === "tall"
                ? "lg:col-span-1 lg:row-span-2"
                : ""
            }`}
          >
            {/* Background */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundImage: `url(${item.image})` }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-300" />

            {/* Content */}
            <div className="absolute bottom-4 left-4 right-4 text-white z-10">
              <h3 className="text-lg lg:text-xl font-bold">{item.title}</h3>
              <p className="text-sm text-gray-200 mt-1 line-clamp-2">{item.subtitle}</p>
              <p className="text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                Click for more →
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default NewsSection;
