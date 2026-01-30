import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

export default function MapPage() {
  const [startPlace, setStartPlace] = useState("");
  const [destination, setDestination] = useState("");

  const [map, setMap] = useState(null);
  const routingRef = useRef(null);

  const geocodePlace = async (place) => {
    if (!place) return null;

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${place}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.length > 0) {
        return [
          parseFloat(data[0].lat),
          parseFloat(data[0].lon)
        ];
      }
    } catch (err) {
      console.error("Geocoding error:", err);
    }

    return null;
  };

  useEffect(() => {
    const loadRoute = async () => {
      if (!map || !startPlace || !destination) return;

      const startCoords = await geocodePlace(startPlace);
      const destCoords = await geocodePlace(destination);

      if (!startCoords || !destCoords) {
        alert("Unable to geocode one of the locations.");
        return;
      }

      // Remove old route
      if (routingRef.current) {
        map.removeControl(routingRef.current);
        routingRef.current = null;
      }

      // Create new routing control
      const routing = L.Routing.control({
        waypoints: [
          L.latLng(startCoords[0], startCoords[1]),
          L.latLng(destCoords[0], destCoords[1]),
        ],
        showAlternatives: true,
        lineOptions: {
          styles: [{ color: "blue", weight: 5 }],
        },
        router: new L.Routing.OSRMv1({
          serviceUrl: "https://router.project-osrm.org/route/v1",
        }),
      }).addTo(map);

      routingRef.current = routing;

      map.setView(startCoords, 7);
    };

    loadRoute();
  }, [startPlace, destination, map]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-4">Travel Route Map</h1>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <input
          className="p-3 border rounded-lg"
          placeholder="Enter Starting Place"
          value={startPlace}
          onChange={(e) => setStartPlace(e.target.value)}
        />

        <input
          className="p-3 border rounded-lg"
          placeholder="Enter Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>

      {/* Map */}
      <div className="w-full h-[550px] rounded-lg overflow-hidden shadow-xl">
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          className="w-full h-full"
          whenCreated={setMap}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap"
          />
        </MapContainer>
      </div>
    </div>
  );
}
