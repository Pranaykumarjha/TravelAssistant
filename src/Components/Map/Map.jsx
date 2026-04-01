import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import useStyles from "./styles";
import { Paper, Typography, Rating } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";

// ✅ Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// 📍 Track map movement (replacement for onChange)
const MapEvents = ({ setCoordinates, setBounds }) => {
  const map = useMap();

  useEffect(() => {
    const handleMove = () => {
      const center = map.getCenter();
      const bounds = map.getBounds();

      setCoordinates({ lat: center.lat, lng: center.lng });
      setBounds({
        ne: bounds.getNorthEast(),
        sw: bounds.getSouthWest(),
      });
    };

    map.on("moveend", handleMove);

    return () => {
      map.off("moveend", handleMove);
    };
  }, [map, setCoordinates, setBounds]);

  return null;
};

const Map = ({
  setCoordinates,
  setBounds,
  coordinates,
  places,
  setChildClicked,
}) => {
  const classes = useStyles();
  const isDesktop = useMediaQuery("(min-width:600px)");

  return (
    <div className={classes.mapContainer}>
      <MapContainer
        center={[
          coordinates?.lat || 12.9716,
          coordinates?.lng || 77.5946,
        ]}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
      >
        <MapEvents setCoordinates={setCoordinates} setBounds={setBounds} />

        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {places?.map((place, i) => {
          if (!place?.latitude || !place?.longitude) return null;

          return (
            <Marker
              key={i}
              position={[
                Number(place.latitude),
                Number(place.longitude),
              ]}
              eventHandlers={{
                click: () => setChildClicked(i),
              }}
            >
              <Popup>
                {!isDesktop ? (
                  <Typography variant="subtitle2">
                    {place.name}
                  </Typography>
                ) : (
                  <Paper elevation={3} style={{ padding: "10px" }}>
                    <Typography variant="subtitle2" gutterBottom>
                      {place.name}
                    </Typography>

                    <img
                      style={{
                        width: "100px",
                        borderRadius: "8px",
                      }}
                      src={
                        place?.photo?.images?.large?.url ||
                        "https://placehold.co/600x400?text=No+Image"
                      }
                      alt={place.name}
                    />

                    <Rating
                      name="read-only"
                      size="small"
                      value={Number(place.rating)}
                      readOnly
                    />
                  </Paper>
                )}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default Map;