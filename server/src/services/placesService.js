const GEO_KEY = import.meta.env.VITE_GEOAPIFY_KEY;

export const fetchPlaces = async (lat, lon, category) => {
  const url = `https://api.geoapify.com/v2/places?categories=${category}&filter=circle:${lon},${lat},5000&limit=15&apiKey=${GEO_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  return data.features || [];
};
