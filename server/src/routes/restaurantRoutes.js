import express from "express";
const router = express.Router();

router.get("/nearby", async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: "Latitude & Longitude required" });
    }

    const url = `https://api.geoapify.com/v2/places?
      categories=catering.restaurant
      &filter=circle:${lng},${lat},5000
      &limit=20
      &apiKey=${process.env.GEOAPIFY_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    const restaurants = data.features.map((place) => ({
      name: place.properties.name || "Unknown",
      address: place.properties.formatted,
      distance: place.properties.distance, // meters
      priceRange: estimatePrice(),
    }));

    res.json(restaurants);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch restaurants" });
  }
});

function estimatePrice() {
  const prices = ["₹100–₹300", "₹300–₹600", "₹600–₹1000"];
  return prices[Math.floor(Math.random() * prices.length)];
}

export default router;
