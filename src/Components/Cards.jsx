function Cards({ index, title, items = [] }) {
  return (
    <div className="relative bg-white rounded-lg shadow p-6">
      <div className="absolute top-4 right-6 text-4xl font-bold text-gray-200 select-none">
        {String(index).padStart(2, "0")}
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>

      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded p-3">
            <div>
              <div className="text-sm font-medium text-gray-800">{it.title}</div>
              <div className="text-xs text-gray-500">{it.meta}</div>
            </div>
            <div className="text-xs text-gray-500">{it.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Cards 