export default function Home() {
  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=60')",
      }}
    >
      {/* Glassmorphism Card */}
      <div className="bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-10 max-w-2xl text-center border border-white/30">

        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-4">
          Explore the World
        </h1>

        <p className="text-lg text-white/90 mb-8">
          Get personalized itineraries, find the best attractions, restaurants, 
          and plan your perfect trip with AI-powered recommendations.
        </p>

        {/* Buttons */}
        <div className="flex gap-6 justify-center">
          <a
            href="/create-plan"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
          >
            Create Itinerary
          </a>

          <a
            href="/map"
            className="px-6 py-3 bg-white/80 text-indigo-700 font-semibold rounded-xl shadow-lg hover:bg-white transition transform hover:scale-105"
          >
            Explore Map
          </a>
        </div>
      </div>
    </div>
  );
}
