import { useEffect, useRef, useState, useCallback } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix marker icons
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
  ._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Configuration constants
const MIN_DISTANCE_METERS = 5; // Minimum distance between points
const MAX_PATH_POINTS = 100; // Maximum path points to prevent memory issues
const MAX_ACCURACY_METERS = 50; // Maximum GPS accuracy to accept
const UPDATE_THROTTLE_MS = 1000; // Throttle updates to 1 second

// Helper function to calculate distance between two coordinates
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

// Type definitions
interface LocationPoint {
  lat: number;
  lon: number;
  timestamp: number;
  accuracy?: number;
}

interface CurrentLocation {
  lat: number;
  lon: number;
  timestamp: number;
  accuracy?: number;
}

const App = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const [location, setLocation] = useState<CurrentLocation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [path, setPath] = useState<LocationPoint[]>([]);

  // Throttled location update function
  const updateLocation = useCallback((newLocation: CurrentLocation) => {
    const now = Date.now();
    
    // Throttle updates
    if (now - lastUpdateRef.current < UPDATE_THROTTLE_MS) {
      return;
    }
    
    lastUpdateRef.current = now;
    
    // Accuracy filter - ignore poor GPS readings
    if (newLocation.accuracy && newLocation.accuracy > MAX_ACCURACY_METERS) {
      console.warn(`Poor GPS accuracy: ${newLocation.accuracy}m, ignoring update`);
      return;
    }
    
    // Distance filter - prevent spam points
    if (location) {
      const distance = calculateDistance(
        location.lat,
        location.lon,
        newLocation.lat,
        newLocation.lon
      );
      
      if (distance < MIN_DISTANCE_METERS) {
        console.log(`Distance too small: ${distance.toFixed(2)}m, ignoring update`);
        return;
      }
    }
    
    setLocation(newLocation);
    
    // Update path with timestamp
    setPath((prevPath) => {
      const newPath = [...prevPath, {
        lat: newLocation.lat,
        lon: newLocation.lon,
        timestamp: newLocation.timestamp,
        accuracy: newLocation.accuracy
      }];
      
      // Auto path limit - prevent huge arrays
      if (newPath.length > MAX_PATH_POINTS) {
        return newPath.slice(-MAX_PATH_POINTS);
      }
      
      return newPath;
    });
  }, [location]);

  // Get user location
  useEffect(() => {
    if (!navigator.geolocation) return;
    
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const accuracy = pos.coords.accuracy;
        const timestamp = pos.timestamp;
        
        updateLocation({ lat, lon, timestamp, accuracy });
      },
      (err) => setError(err.message),
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000,
      },
    );
    
    return () => navigator.geolocation.clearWatch(watchId);
  }, [updateLocation]);

  // Initialize map
  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      const map = L.map(mapRef.current).setView([20.3573, 85.695], 13);

      // 🌍 Normal (OSM)
      const normalLayer = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution: "",
        },
      );

      // 🛰️ Satellite (Esri)
      const satelliteLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles © Esri",
        },
      );

      // Add default layer
      satelliteLayer.addTo(map);

      // 🔥 Layer control (toggle)
      L.control
        .layers(
          {
            "Satellite Map": satelliteLayer,
            "Normal Map": normalLayer,
          },
          {},
        )
        .addTo(map);

      mapInstanceRef.current = map;
    }

    return () => {
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Add marker when location is available
  // useEffect(() => {
  //   if (!location || !mapInstanceRef.current) return;

  //   const map = mapInstanceRef.current;

  //   // Move map to current location
  //   map.setView([location.lat, location.lon], 15);

  //   // Add marker
  //   L.marker([location.lat, location.lon])
  //     .addTo(map)
  //     .bindPopup("Your current location")
  //     .openPopup();
  // }, [location]);
  // Update marker and polyline when location or path changes
  useEffect(() => {
    if (!location || !mapInstanceRef.current) return;

    const map = mapInstanceRef.current;

    // Move map to current location
    map.setView([location.lat, location.lon], 17);

    // Single moving marker - prevent memory leaks
    if (markerRef.current) {
      // Update existing marker position
      markerRef.current.setLatLng([location.lat, location.lon]);
      
      // Update popup with timestamp
      const timeString = new Date(location.timestamp).toLocaleTimeString();
      const accuracyInfo = location.accuracy ? ` (±${location.accuracy.toFixed(1)}m)` : '';
      markerRef.current.setPopupContent(`Live location<br>Time: ${timeString}${accuracyInfo}`);
    } else {
      // Create new marker
      markerRef.current = L.marker([location.lat, location.lon])
        .addTo(map)
        .bindPopup(`Live location<br>Time: ${new Date(location.timestamp).toLocaleTimeString()}`);
    }

    // Smooth polyline update
    if (polylineRef.current && path.length > 0) {
      const pathCoords = path.map(point => [point.lat, point.lon] as [number, number]);
      polylineRef.current.setLatLngs(pathCoords);
    } else if (path.length > 0) {
      const pathCoords = path.map(point => [point.lat, point.lon] as [number, number]);
      polylineRef.current = L.polyline(pathCoords, {
        color: "red",
        weight: 4,
        smoothFactor: 1, // Enable smooth polyline
      }).addTo(map);
    }
  }, [location, path]);

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="bg-red-600 w-full md:w-1/2 p-4 text-white">
        <h2>Current Location</h2>
        {location ? (
          <div>
            <p>
              Latitude: {location.lat.toFixed(6)} <br />
              Longitude: {location.lon.toFixed(6)} <br />
              Time: {new Date(location.timestamp).toLocaleTimeString()} <br />
              {location.accuracy && `Accuracy: ±${location.accuracy.toFixed(1)}m`}
            </p>
            <p className="mt-2 text-sm">
              Path Points: {path.length}/{MAX_PATH_POINTS}
            </p>
          </div>
        ) : (
          <p>Loading location...</p>
        )}
        {error && <p className="text-yellow-300">Error: {error}</p>}
        {/* https://zgctxxlv-5173.inc1.devtunnels.ms/ */}
      </div>

      <div ref={mapRef} className="h-1/2 md:h-full w-full md:w-1/2" />
    </div>
  );
};

export default App;
