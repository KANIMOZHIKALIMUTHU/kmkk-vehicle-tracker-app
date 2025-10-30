import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Polyline, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Required: Dummy route first coordinate
const INITIAL_CENTER = [11.016844, 76.955833];

const vehicleIcon = new L.DivIcon({
  html: '<span style="font-size:2rem">🚗</span>',
  className: "",
  iconSize: [30, 30]
});

function formatElapsed(start, current) {
  if (!start || !current) return '0s';
  const diffMs = new Date(current).getTime() - new Date(start).getTime();
  const min = Math.floor(diffMs / 60000);
  const sec = Math.floor((diffMs % 60000) / 1000);
  return `${min}m ${sec}s`;
}

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = x => (x * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculateSpeedKmH(currentIndex, routeData) {
  if (currentIndex === 0) return '0.00';
  const curr = routeData[currentIndex];
  const prev = routeData[currentIndex - 1];
  const dist = calculateDistanceKm(prev.lat, prev.lng, curr.lat, curr.lng);
  const t1 = new Date(prev.timestamp).getTime();
  const t2 = new Date(curr.timestamp).getTime();
  const hours = (t2 - t1) / (1000 * 60 * 60);
  if (hours === 0) return "N/A";
  const speed = dist / hours;
  return speed.toFixed(2);
}

const VehicleMap = () => {
  const [routeData, setRouteData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/dummy-route.json");
      const _data = await res.json();
      setRouteData(
        _data.reverse().map(p => ({ lat: p.latitude, lng: p.longitude, timestamp: p.timestamp }))
      );
    };
    load();
  }, []);

  useEffect(() => {
    if (isPlaying && routeData.length > 1 && currentIndex < routeData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(idx => idx + 1);
      }, 1500);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentIndex, routeData]);

  const currentPosition = routeData[currentIndex] || {};
  const traveled = routeData.slice(0, currentIndex + 1).map(p => [p.lat, p.lng]);
  const elapsed = (routeData[0] && currentPosition.timestamp)
    ? formatElapsed(routeData[0].timestamp, currentPosition.timestamp)
    : '0s';
  const speed = calculateSpeedKmH(currentIndex, routeData);

  return (
    <div style={{height: "100vh", width: "100vw", position: "relative"}}>
      <MapContainer
        center={INITIAL_CENTER}
        zoom={14}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Full route */}
        {routeData.length > 0 &&
          <Polyline positions={routeData.map(p => [p.lat, p.lng])}
            pathOptions={{ color: "gray", weight: 3, opacity: 0.5 }} />}
        {/* Traveled path */}
        {traveled.length > 1 &&
          <Polyline positions={traveled}
            pathOptions={{ color: "red", weight: 6, opacity: 0.8 }} />}
        {/* Vehicle marker */}
        {currentPosition.lat &&
          <Marker position={[currentPosition.lat, currentPosition.lng]} icon={vehicleIcon} />}
      </MapContainer>
      <div style={{
        position: "absolute",
    top: "1rem",
    right: "1rem",
    background: "rgba(255,255,255,0.98)",
    boxShadow: "0 1px 8px #3332",
    borderRadius: "0.75rem",
    padding: "1rem",
    zIndex: 9999,        // Use a high zIndex!
    width: "320px",
    maxWidth: "90vw"
      }}>
        <h2 style={{fontWeight: "bold", fontSize: "1.25rem", marginBottom: "0.75rem"}}>Vehicle Status</h2>
        <div style={{fontSize: "0.95rem", marginBottom: "0.5rem"}}>
          <p>
            Coordinate: <span style={{fontFamily:"monospace", color:"#3490dc"}}>
              {currentPosition.lat?.toFixed(6)}, {currentPosition.lng?.toFixed(6)}
            </span>
          </p>
          <p>Timestamp: <span>
            {currentPosition.timestamp ? new Date(currentPosition.timestamp).toLocaleTimeString() : 'N/A'}
          </span></p>
          <p>Speed: <span>{speed} km/h</span></p>
          <p>Elapsed: <span>{elapsed}</span></p>
        </div>
        <div style={{display: "flex", gap: "0.5rem", marginTop: "0.5rem"}}>
          <button onClick={() => setIsPlaying(val => !val)}
            style={{
              flex: 1, padding: "0.5rem 1rem", color: "#fff", fontWeight: "bold",
              borderRadius: "0.5rem", background: isPlaying ? "#ef4444" : "#22c55e"
            }}>{isPlaying ? "Pause" : "Play"}</button>
          <button onClick={() => { setIsPlaying(false); setCurrentIndex(0); }}
            style={{
              padding: "0.5rem 1rem", background: "#e5e7eb", color: "#334155",
              fontWeight: "bold", borderRadius: "0.5rem"
            }}>Reset</button>
        </div>
      </div>
    </div>
  );
};

export default VehicleMap;
