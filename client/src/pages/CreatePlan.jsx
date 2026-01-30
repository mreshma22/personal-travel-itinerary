import { useItinerary } from "../context/ItineraryContext";
import { useState } from "react";

export default function CreatePlan() {
  const { addItinerary } = useItinerary();
  const [startPlace, setStartPlace] = useState("");
  const [destination, setDestination] = useState("");
  const [title, setTitle] = useState("");      // ✅ Title state
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState("");
  const [interests, setInterests] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");

  const generateItinerary = async () => {
    if (!budget || !duration || !interests) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setAiResponse("");

    // Simulated AI Call — replace with backend API route later
    setTimeout(() => {
      setAiResponse(
        `✅ **Your Personalized Itinerary**\n\n` +
          `**Budget:** ${budget}\n` +
          `**Duration:** ${duration} days\n` +
          `**Interests:** ${interests}\n\n` +
          `🔹 *Day 1:* Arrival + explore local markets\n` +
          `🔹 *Day 2:* Visit top attractions based on your interests\n` +
          `🔹 *Day 3:* Relaxation + food experiences\n` +
          `✨ Recommended hotels and restaurants included.\n`
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="pt-24 px-6 min-h-screen bg-gray-100 flex justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl w-full border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          AI Trip Planner ✨
        </h1>

        {/* ✅ TITLE (NEW FIELD) */}
        <label className="font-medium text-gray-700">Itinerary Title</label>
        <input
          type="text"
          placeholder="Ex: Goa 3-Day Trip, Bangalore Weekend Plan"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 mt-1 mb-4 border rounded-xl focus:ring-2 focus:ring-indigo-500"
        />

        {/* Budget */}
        <label className="font-medium text-gray-700">Budget (₹)</label>
        <input
          type="number"
          placeholder="Enter budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full p-3 mt-1 mb-4 border rounded-xl focus:ring-2 focus:ring-indigo-500"
        />

        {/* Starting Place */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Starting Place</label>
          <input
            type="text"
            value={startPlace}
            onChange={(e) => setStartPlace(e.target.value)}
            placeholder="Enter your starting location"
            className="w-full p-3 border rounded-lg focus:ring focus:ring-indigo-300"
          />
        </div>

        {/* Destination */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Destination</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter your destination"
            className="w-full p-3 border rounded-lg focus:ring focus:ring-indigo-300"
          />
        </div>

        {/* Duration */}
        <label className="font-medium text-gray-700">Duration (days)</label>
        <input
          type="number"
          placeholder="Enter travel duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full p-3 mt-1 mb-4 border rounded-xl focus:ring-2 focus:ring-indigo-500"
        />

        {/* Interests */}
        <label className="font-medium text-gray-700">Interests</label>
        <textarea
          placeholder="Adventure, beaches, food, nightlife..."
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          className="w-full p-3 mt-1 mb-4 border rounded-xl h-24 focus:ring-2 focus:ring-indigo-500"
        ></textarea>

        {/* Generate Button */}
        <button
          onClick={generateItinerary}
          className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
        >
          {loading ? "Generating..." : "Generate Itinerary"}
        </button>
        <button
          onClick={generateItinerary}
          className="mt-3 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg"
        >
          🔄 Regenerate using AI
        </button>


        {/* AI Response */}
        {aiResponse && (
          <div className="p-4 bg-white rounded-xl shadow-md mt-6">
            <h2 className="text-xl font-semibold mb-3">AI Generated Itinerary</h2>

            <pre className="whitespace-pre-wrap text-gray-700">
              {aiResponse}
            </pre>

            {/* SAVE BUTTON */}
            <button
              onClick={() => {
                if (!title || !aiResponse) {
                  alert("Please enter a title and generate an itinerary first.");
                  return;
                }

                addItinerary({
                  title,
                  startPlace,
                  destination,
                  budget,
                  duration,
                  interests,
                  content: aiResponse,
                });

                alert("✅ Itinerary Saved Successfully!");
              }}
              className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
            >
              Save Itinerary
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
