import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  Paper,
} from "@mui/material";
import useStyles from "./styles";

const Header = ({ setCoordinates }) => {
  const classes = useStyles();

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  // 🔥 Fetch suggestions
  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.length < 3) {
      setResults([]);
      return;
    }

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${value}&format=json`
      );
      const data = await res.json();

      setResults(data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 When user selects a result
  const handleSelect = (place) => {
    setSearch(place.display_name);
    setResults([]);

    setCoordinates({
      lat: Number(place.lat),
      lng: Number(place.lon),
    });
  };

  return (
    <AppBar position="static">
      <Toolbar className={classes.toolbar}>
        <Typography variant="h5" className={classes.title}>
          Travel Advisor
        </Typography>

        <Box display="flex" position="relative">
          <Typography variant="h6" className={classes.title}>
            Explore new places
          </Typography>

          <div className={classes.search}>
            <InputBase
              placeholder="Search places..."
              value={search}
              onChange={handleSearch}
              classes={{
                root: classes.inputRoot,
                input: classes.inputInput,
              }}
            />
          </div>

          {/* 🔥 DROPDOWN */}
          {results.length > 0 && (
            <Paper
              elevation={3}
              style={{
                position: "absolute",
                top: "60px",
                left: 0,
                width: "300px",
                maxHeight: "300px",
                overflowY: "auto",
                zIndex: 1000,
              }}
            >
              {results.slice(0, 5).map((place, i) => (
                <div
                  key={i}
                  onClick={() => handleSelect(place)}
                  style={{
                    padding: "10px",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {place.display_name}
                </div>
              ))}
            </Paper>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;