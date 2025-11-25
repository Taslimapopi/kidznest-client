export default function ProductCard({ toy }) {
  return (
    <article className="group bg-white rounded-lg shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <div className="w-full h-44 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center mb-4">
        <img src={toy.image} alt={toy.title} className="object-cover w-full h-full"/>
      </div>

      <h3 className="font-semibold text-lg">{toy.title}</h3>
      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{toy.description}</p>

      <div className="mt-auto pt-4 flex items-center justify-between">
        <div>
          <div className="text-rose-600 font-bold">${toy.price}</div>
          <div className="text-xs text-gray-400">{toy.category} · {toy.date}</div>
        </div>

        <button className="ml-4 px-3 py-1 rounded-md border text-sm hover:bg-rose-50">Details</button>
      </div>
    </article>
  );
}
