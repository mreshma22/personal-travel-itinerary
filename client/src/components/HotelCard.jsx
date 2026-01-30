export default function HotelCard({ place }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4">
      <h2 className="text-xl font-semibold mb-1">{place.name}</h2>

      <p className="text-sm text-gray-600 mb-2">
        📍 {place.address}
      </p>

      <div className="flex justify-between items-center mt-3">
        <span className="text-yellow-600 font-medium">
          ⭐ {place.rating || "N/A"}
        </span>

        <span className="text-green-600 font-semibold">
          ₹ {place.price}
        </span>
      </div>

      <p className="mt-2 text-sm text-indigo-600">
        {place.category}
      </p>
    </div>
  );
}
