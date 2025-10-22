'use client'

import { useState, useMemo } from 'react';
import Image from 'next/image';

const articles = [
  // ✅ Replace with your actual article data
  {
    id: 1,
    title: 'New ICU Wing Inaugurated',
    subtitle: 'Our brand new ICU wing is now open to serve critical patients.',
    image: '/image/labratory.jpg',
    category: 'news',
  },
  {
    id: 2,
    title: 'Hospital Blog: Nutrition Tips',
    subtitle: 'Learn from our nutritionists about what to eat during recovery.',
    image: '/image/ampoules.jpg',
    category: 'blog',
  },
  {
    id: 3,
    title: 'Free Health Camp on August 12',
    subtitle: 'We are offering a free medical checkup camp on August 12.',
    image: '/image/dep.jpg',
    category: 'announcement',
  },
  {
    id: 4,
    title: 'Mental Health in Healthcare',
    subtitle: 'Let’s talk about mental wellness for patients and staff.',
    image: '/image/labratory.jpg',
    category: 'blog',
  },
  {
    id: 5,
    title: 'Research Partnership Signed',
    subtitle: 'We’ve signed a research partnership with XYZ University.',
    image: '/image/orthopedic.jpg',
    category: 'news',
  },
  {
    id: 6,
    title: 'New Blood Bank Opened',
    subtitle: 'The hospital has opened a fully equipped new blood bank.',
    image: '/image/vaccination.jpg',
    category: 'news',
  },
  {
    id: 7,
    title: 'Announcement: New Visiting Hours',
    subtitle: 'We have updated our patient visiting hours effective immediately.',
    image: '/image/medicine.jpg',
    category: 'announcement',
  },
  // ➕ Add more as needed
];

const categories = ['all', 'news', 'announcement', 'blog'];

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === 'all' || article.category === activeCategory;
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.subtitle.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-4 gap-10">
      {/* Sidebar Filter */}
      <aside className="md:col-span-1">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Categories</h2>
        <ul className="space-y-3">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(6); // Reset pagination on category change
                }}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium capitalize ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Articles Grid */}
      <section className="md:col-span-3 space-y-6">
        {/* Search bar */}
        <div className="mb-15">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(6); // Reset when searching
            }}
            className="w-full border px-4 py-3 rounded-lg shadow-sm"
          />
        </div>

        {/* Cards */}
        {visibleArticles.map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition-all overflow-hidden"
          >
            <Image
              src={article.image}
              alt={article.title}
              width={800}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 space-y-2">
              <h3 className="text-2xl font-bold text-gray-800">
                {article.title}
              </h3>
              <p className="text-gray-600">{article.subtitle}</p>
              <button className="text-blue-600 font-medium hover:underline mt-2">
                Click for more →
              </button>
            </div>
          </div>
        ))}

        {/* Load More */}
        {visibleCount < filteredArticles.length && (
          <div className="text-center mt-8">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Load More
            </button>
          </div>
        )}

        {/* No results */}
        {filteredArticles.length === 0 && (
          <p className="text-center text-gray-500 py-10">No articles found.</p>
        )}
      </section>
    </div>
  );
}
