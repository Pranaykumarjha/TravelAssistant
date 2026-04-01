import React, { useState, useEffect } from "react";

import { CssBaseline } from "@mui/material";
import Header from "./Components/Header/Header";
import List from "./Components/List/List";
import Map from "./Components/Map/Map";
import { getPlacesData } from "./api";

const App = () => {
  const [places, setPlaces] = useState([]);
  const [filteredPlaces, setFilteredPlaces] = useState([]);

  // ✅ FIX: give default coordinates (prevents crash)
  const [coordinates, setCoordinates] = useState({
    lat: 12.9716,
    lng: 77.5946,
  });

  const [bounds, setBounds] = useState(null);
  const [type, setType] = useState("restaurants");
  const [rating, setRating] = useState("");
  const [childClicked, setChildClicked] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // 📍 Get user location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        setCoordinates({ lat: latitude, lng: longitude });
      },
      () => {
        // fallback if location denied
        setCoordinates({ lat: 12.9716, lng: 77.5946 });
      }
    );
  }, []);

  // 🔍 Filter places by rating
  useEffect(() => {
    const filtered = places.filter(
      (place) => Number(place.rating) > Number(rating)
    );
    setFilteredPlaces(filtered);
  }, [rating, places]);

  // 🌍 Fetch places
  useEffect(() => {
    if (!bounds?.sw || !bounds?.ne) return;

    setIsLoading(true);

    getPlacesData(type, bounds.sw, bounds.ne).then((data) => {
      setPlaces(
        data?.filter((place) => place.name && place.num_reviews > 0)
      );
      setFilteredPlaces([]);
      setIsLoading(false);
    });
  }, [type, bounds]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <CssBaseline />

      <Header setCoordinates={setCoordinates} />

      <div style={{ display: "flex", flex: 1 }}>
        {/* LEFT PANEL */}
        <div style={{ width: "300px", borderRight: "1px solid #ccc" }}>
          <List
            places={filteredPlaces.length ? filteredPlaces : places}
            type={type}
            setType={setType}
            rating={rating}
            setRating={setRating}
            childClicked={childClicked}
            isLoading={isLoading}
          />
        </div>

        {/* MAP */}
        <Map
          setCoordinates={setCoordinates}
          setBounds={setBounds}
          coordinates={coordinates}
          places={filteredPlaces.length ? filteredPlaces : places}
          setChildClicked={setChildClicked}
        />
      </div>
    </div>
  );
};

export default App;