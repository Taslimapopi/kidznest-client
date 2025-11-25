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
    <div className="min-h-screen max-w-7xl mx-auto my-6 bg-gray-50 dark:bg-neutral-900 text-slate-900 dark:text-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">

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
    </div>
     
  )
}