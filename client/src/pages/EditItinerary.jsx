import { useParams, useNavigate } from "react-router-dom";
import { useItinerary } from "../context/ItineraryContext";
import { useState } from "react";

export default function EditItinerary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { itineraries, updateItinerary } = useItinerary();

  const item = itineraries.find((i) => i.id === Number(id));

  // ✅ Initialize state safely
  const [title, setTitle] = useState(item ? item.title : "");
  const [content, setContent] = useState(item ? item.content : "");

  // ✅ If no item → show fallback UI
  if (!item) {
    return (
      <div className="pt-24 px-6 text-center text-red-600">
        <h2 className="text-2xl font-bold">Itinerary not found ❌</h2>
        <button
          onClick={() => navigate("/itineraries")}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleSave = () => {
    updateItinerary(Number(id), { title, content });
    navigate("/itineraries");
  };

  return (
    <div className="pt-24 px-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center">Edit Itinerary</h1>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <label className="font-medium">Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 mb-4 border rounded-lg"
        />

        <label className="font-medium">Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-60 p-3 mb-4 border rounded-lg"
        ></textarea>

        <button
          onClick={handleSave}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
