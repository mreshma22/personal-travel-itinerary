/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState, useEffect } from "react";

const ItineraryContext = createContext();

export function ItineraryProvider({ children }) {
  const [itineraries, setItineraries] = useState([]);

  // ✅ Load saved itineraries on first render
  useEffect(() => {
    const stored = localStorage.getItem("itineraries");
    if (stored) setItineraries(JSON.parse(stored));
  }, []);

  // ✅ Save to localStorage whenever itineraries change
  useEffect(() => {
    localStorage.setItem("itineraries", JSON.stringify(itineraries));
  }, [itineraries]);

  // ✅ Add new itinerary
  const addItinerary = (newItem) => {
    setItineraries((prev) => [
      ...prev,
      { id: Date.now(), ...newItem }
    ]);
  };

  // ✅ Update an existing itinerary
  const updateItinerary = (id, updatedData) => {
    setItineraries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedData } : item
      )
    );
  };

  // ✅ Delete itinerary
  const deleteItinerary = (id) => {
    setItineraries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ItineraryContext.Provider
      value={{
        itineraries,
        addItinerary,
        updateItinerary,
        deleteItinerary
      }}
    >
      {children}
    </ItineraryContext.Provider>
  );
}

export function useItinerary() {
  return useContext(ItineraryContext);
}
