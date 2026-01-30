import jsPDF from "jspdf";

import { useItinerary } from "../context/ItineraryContext";

export default function Itineraries() {
  const { itineraries, deleteItinerary } = useItinerary();

  return (
    <div className="pt-24 px-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">
        My Saved Itineraries 🧳
      </h1>

      {itineraries.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          No itineraries saved yet.  
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {itineraries.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-2xl shadow-md border border-gray-200"
            >
              <h2 className="text-2xl font-semibold text-indigo-700">
                {item.title}
              </h2>

              <div className="mt-3 text-gray-700 space-y-1">
                <p><strong>From:</strong> {item.startPlace}</p>
                <p><strong>To:</strong> {item.destination}</p>
                <p><strong>Budget:</strong> ₹{item.budget}</p>
                <p><strong>Duration:</strong> {item.duration} days</p>
                <p><strong>Interests:</strong> {item.interests}</p>
              </div>

              <div className="mt-3 p-3 bg-gray-50 rounded-lg whitespace-pre-wrap text-gray-800">
                {item.content}
              </div>

              <button
                onClick={() => {
                  const pdf = new jsPDF();
                  pdf.text(item.title, 10, 10);
                  pdf.text(`From: ${item.startPlace}`, 10, 20);
                  pdf.text(`To: ${item.destination}`, 10, 30);
                  pdf.text(`Budget: ₹${item.budget}`, 10, 40);
                  pdf.text(`Duration: ${item.duration} days`, 10, 50);
                  pdf.text(`Interests: ${item.interests}`, 10, 60);
                  pdf.text("Itinerary:", 10, 80);
                  pdf.text(item.content, 10, 90);
                  pdf.save(`${item.title}.pdf`);
                }}
                className="mt-3 w-full bg-green-600 hover:bg-green-700 py-2 text-white rounded-lg"
              >
                Download PDF
              </button>


              <button
                onClick={() => deleteItinerary(item.id)}
                className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
