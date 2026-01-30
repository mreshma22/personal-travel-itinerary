import { useEffect, useState } from "react";

const GEOAPIFY_KEY = import.meta.env.VITE_GEOAPIFY_KEY;

// Static fallback images
const images = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
];

// Mock price generator
const getPricePerDay = () => {
  return Math.floor(Math.random() * 4000) + 1500; // ₹1500–₹5500
};

export default function Restaurants() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  // Bangalore coordinates (you can replace with user location later)
  const lat = 12.9716;
  const lon = 77.5946;

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      const url =
        "https://api.geoapify.com/v2/places" +
        "?categories=catering.restaurant,accommodation.hotel" +
        `&filter=circle:${lon},${lat},5000` +
        "&limit=18" +
        `&apiKey=${GEOAPIFY_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      setPlaces(data.features || []);
    } catch (error) {
      console.error("Error fetching places:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading restaurants & hotels...</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        🍽 Nearby Restaurants & 🏨 Hotels
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {places.map((place, index) => {
          const props = place.properties;
          const image = images[index % images.length];
          const price = getPricePerDay();
          const distanceKm = props.distance
            ? (props.distance / 1000).toFixed(2)
            : "N/A";

          return (
            <div
              key={props.place_id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={image}
                alt={props.name}
                className="w-full h-44 object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold">
                  {props.name || "Unnamed Place"}
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  {props.address_line2 || "Popular place with good reviews"}
                </p>

                <p className="mt-2 text-sm">
                  💰 <span className="font-semibold">₹{price}</span> / day
                </p>

                <p className="text-sm mt-1">
                  📍 {distanceKm} km away
                </p>

                <button
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                  onClick={() =>
                    alert(
                      `Name: ${props.name}\nDistance: ${distanceKm} km\nAddress: ${props.formatted}`
                    )
                  }
                >
                  View More
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
