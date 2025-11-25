// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <div>hello world from next.js</div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [toys, setToys] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/toys")
      .then((r) => r.json())
      .then((data) => setToys(data.slice(0, 8)))
      .catch(() => setToys([]));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 text-slate-900 dark:text-gray-100">

      {/* NAVBAR */}

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-rose-50 to-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-4 sm:px-6 lg:px-8 py-20 gap-10">

          {/* Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Play. Learn. Grow — Kidznest Toys
            </h1>
            <p className="mt-4 text-gray-600 max-w-lg">
              Safe, educational & fun toys for your children — designed to spark imagination and learning.
            </p>

            <div className="mt-6 flex gap-4">
              <a href="/items" className="bg-rose-600 text-white px-6 py-3 rounded-md hover:bg-rose-700">
                Shop Toys
              </a>
              <a href="/about" className="border px-6 py-3 rounded-md hover:bg-gray-100">
                Learn More
              </a>
            </div>

            <div className="mt-6 text-sm text-gray-500 flex gap-4 flex-wrap">
              ⭐ Premium Quality  
              🚚 Fast Shipping  
              🔒 Secure Payments
            </div>
          </div>

          {/* Image */}
          <div className="max-w-md w-full rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://i.ibb.co/ZHqcWw7/kids-car.jpg"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4 FEATURES SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md">
          <h3 className="font-semibold text-lg">Educational Toys</h3>
          <p className="text-gray-600 mt-2">
            Boost creativity & cognitive skills with carefully selected toys.
          </p>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md">
          <h3 className="font-semibold text-lg">Safe Materials</h3>
          <p className="text-gray-600 mt-2">
            All products are tested & verified for child safety.
          </p>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md">
          <h3 className="font-semibold text-lg">Fast Delivery</h3>
          <p className="text-gray-600 mt-2">
            Quick delivery across the country with easy returns.
          </p>
        </div>
      </section>

      {/* POPULAR ITEMS PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Popular Picks</h2>
            <p className="text-gray-500 text-sm">Our most loved toys by parents</p>
          </div>
          <a href="/items" className="text-rose-600 hover:underline">
            View All →
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {toys.length ? (
            toys.map((toy) => (
              <div key={toy._id} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md">
                <div className="h-40 bg-gray-100 rounded-md overflow-hidden mb-3">
                  <img src={toy.image} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-lg">{toy.title}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{toy.description}</p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-rose-600 font-semibold">${toy.price}</span>
                  <a href={`/items/${toy._id}`} className="text-sm border px-3 py-1 rounded hover:bg-rose-50">
                    Details
                  </a>
                </div>
              </div>
            ))
          ) : (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-white rounded-lg p-4 h-52"></div>
            ))
          )}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-rose-50 rounded-lg px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="font-bold text-xl">Become a seller today!</h3>
            <p className="text-gray-600 text-sm">
              Add your own products and manage your shop with ease.
            </p>
          </div>

          <div className="flex gap-3">
            <a href="/register" className="px-5 py-2 bg-rose-600 text-white rounded-md">
              Get Started
            </a>
            <a href="/contact" className="px-5 py-2 border rounded-md">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">What Parents Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-600">“Amazing quality toys, my child loves them!”</p>
            <span className="font-semibold block mt-4">— Ayesha</span>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-600">“Fast delivery and great service.”</p>
            <span className="font-semibold block mt-4">— Rafi</span>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-600">“Perfect educational toys for toddlers.”</p>
            <span className="font-semibold block mt-4">— Maria</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
    </div>
  );
}
