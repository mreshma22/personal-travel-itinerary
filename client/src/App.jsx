import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";

// Pages
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import RestaurantsPage from "./pages/RestaurantsPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePlan from "./pages/CreatePlan";
import Itineraries from "./pages/Itineraries";
import EditItinerary from "./pages/EditItinerary";

// Context
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create-plan" element={<CreatePlan />} />
          <Route path="/itinerary/edit/:id" element={<EditItinerary />} />
          <Route path="/itineraries" element={<Itineraries />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
