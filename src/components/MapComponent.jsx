//! Without Map Library - Enhanced Visuals and Animations 
// import React, { useState } from "react";
// import { MapPin, Navigation } from "lucide-react";
// import useInView from "./hooks/useInView";

// // Mock data (keep this in the component file for now, or move to a separate mock file)
// const mockGeoFences = [
//   {
//     id: 1,
//     name: "Downtown Zone",
//     lat: 40.7128,
//     lng: -74.006,
//     radius: 500,
//     active: true,
//   },
//   {
//     id: 2,
//     name: "Warehouse Area",
//     lat: 40.7589,
//     lng: -73.9851,
//     radius: 300,
//     active: true,
//   },
// ];

// const MapComponent = ({
//   devices,
//   selectedDevice,
//   onDeviceSelect,
//   showCoordinates = true,
//   geoFences = mockGeoFences, // Use mock for illustration
// }) => {
//   const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.006 });
//   const [ref, isInView] = useInView(0.1);

//   return (
//     <div 
//       ref={ref}
//       className={`relative w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden rounded-xl border border-white/20 backdrop-blur-sm transform transition-all duration-1000 ${
//         isInView ? "scale-100 opacity-100" : "scale-95 opacity-0"
//       }`}
//     >
//       {/* Coordinate Display with Glass Morphism */}
//       {showCoordinates && (
//         <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 p-4 rounded-2xl shadow-lg z-10 min-w-52 transform transition-all duration-500 hover:bg-white/30">
//           <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
//             <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-2">
//               <Navigation className="w-4 h-4 text-white" />
//             </div>
//             Live Coordinates
//           </h4>
//           <div className="text-xs space-y-2">
//             <div className="flex justify-between items-center p-2 bg-white/30 rounded-lg">
//               <span className="text-gray-600 font-medium">Latitude:</span>
//               <span className="font-mono text-gray-800 bg-white/40 px-2 py-1 rounded">
//                 {mapCenter.lat.toFixed(6)}
//               </span>
//             </div>
//             <div className="flex justify-between items-center p-2 bg-white/30 rounded-lg">
//               <span className="text-gray-600 font-medium">Longitude:</span>
//               <span className="font-mono text-gray-800 bg-white/40 px-2 py-1 rounded">
//                 {mapCenter.lng.toFixed(6)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Animated Grid Background */}
//       <div className="absolute inset-0 opacity-10">
//         <div className="grid grid-cols-12 grid-rows-8 h-full">
//           {Array.from({ length: 96 }).map((_, i) => (
//             <div key={i} className="border border-blue-300 animate-pulse" style={{
//               animationDelay: `${i * 0.1}s`,
//               animationDuration: '3s'
//             }}></div>
//           ))}
//         </div>
//       </div>

//       {/* Floating Particles */}
//       <div className="absolute inset-0">
//         {[...Array(15)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse opacity-30"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Geo-fences with Modern Styling */}
//       {geoFences.map((fence, index) => (
//         <div
//           key={fence.id}
//           className="absolute transform -translate-x-1/2 -translate-y-1/2 border-2 border-purple-400/50 rounded-full bg-gradient-to-br from-purple-200/30 to-pink-200/30 backdrop-blur-sm animate-pulse"
//           style={{
//             left: `${20 + index * 30}%`,
//             top: `${30 + index * 25}%`,
//             width: "150px",
//             height: "150px",
//             animationDuration: '2s'
//           }}
//         >
//           <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-purple-700 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg border border-white/30">
//             {fence.name}
//           </div>
//           <div className="absolute top-3 left-3 text-xs text-purple-600 bg-white/70 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/30">
//             {fence.lat.toFixed(4)}, {fence.lng.toFixed(4)}
//           </div>
//         </div>
//       ))}

//       {/* Device markers with enhanced animations */}
//       {devices.map((device, index) => (
//         <div
//           key={device.id}
//           className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 hover:scale-125 z-10 ${
//             selectedDevice === device.id ? "scale-125" : ""
//           }`}
//           style={{
//             left: `${25 + index * 25}%`,
//             top: `${40 + index * 20}%`,
//           }}
//           onClick={() => {
//             onDeviceSelect(device.id);
//             setMapCenter({ lat: device.lat, lng: device.lng });
//           }}
//         >
//           <div className="relative">
//             <div
//               className={`p-3 rounded-2xl shadow-2xl backdrop-blur-sm border-2 ${
//                 device.status === "active" 
//                   ? "bg-gradient-to-r from-green-400 to-emerald-500 border-green-300/50 shadow-green-500/30" 
//                   : "bg-gradient-to-r from-gray-400 to-gray-500 border-gray-300/50 shadow-gray-500/30"
//               }`}
//             >
//               <MapPin className="w-6 h-6 text-white drop-shadow-lg" />
//               {device.status === "active" && (
//                 <>
//                   <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping"></div>
//                   <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full"></div>
//                 </>
//               )}
//             </div>
            
//             {/* Enhanced Device Info Card */}
//             <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-lg border border-white/30 px-4 py-3 rounded-xl shadow-2xl whitespace-nowrap">
//               <div className="font-semibold text-gray-800 text-sm mb-2 flex items-center">
//                 <div className={`w-2 h-2 rounded-full mr-2 ${device.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
//                 {device.name}
//               </div>
//               <div className="text-gray-600 font-mono text-xs space-y-1">
//                 <div className="flex justify-between gap-4">
//                   <span>Coords:</span>
//                   <span>{device.lat.toFixed(4)}, {device.lng.toFixed(4)}</span>
//                 </div>
//                 <div className="flex justify-between gap-4">
//                   <span>Speed:</span>
//                   <span>{device.speed} mph</span>
//                 </div>
//                 <div className="flex justify-between gap-4">
//                   <span>Battery:</span>
//                   <span className={`${device.battery > 50 ? 'text-green-600' : 'text-red-600'}`}>
//                     {device.battery}%
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MapComponent;

//! With Map Library - Leaflet Implementation

// import React, { useState, useEffect, useRef } from "react";
// import { Navigation, X, Minimize2, Maximize2 } from "lucide-react";
// import useInView from "./hooks/useInView";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// // ✅ Proper ES imports for marker images (fixes require() error)
// import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
// import markerIcon from "leaflet/dist/images/marker-icon.png";
// import markerShadow from "leaflet/dist/images/marker-shadow.png";

// // Fix for default marker icons
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: markerIcon2x,
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });

// // ✅ Mock geofences
// const mockGeoFences = [
//   {
//     id: 1,
//     name: "Downtown Zone",
//     lat: 40.7128,
//     lng: -74.006,
//     radius: 500,
//     active: true,
//   },
//   {
//     id: 2,
//     name: "Warehouse Area",
//     lat: 40.7589,
//     lng: -73.9851,
//     radius: 300,
//     active: true,
//   },
// ];

// // ✅ Custom marker icon
// const createDeviceMarker = (status) => {
//   const bgColor = status === "active" ? "#10b981" : "#9ca3af";
//   const svg = `
//     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24" height="24">
//       <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10
//       10-4.48 10-10S17.52 2 12 2zm0 18
//       c-4.41 0-8-3.59-8-8s3.59-8 8-8
//       8 3.59 8 8-3.59 8-8 8zm0-13
//       c-2.76 0-5 2.24-5 5s2.24 5 5
//       5 5-2.24 5-5-2.24-5-5-5z"/>
//     </svg>
//   `;

//   return L.divIcon({
//     html: `
//       <div style="
//         position: relative;
//         background-color: ${bgColor};
//         border: 3px solid white;
//         border-radius: 50%;
//         width: 40px;
//         height: 40px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//         cursor: pointer;
//         transition: transform 0.2s;
//       ">
//         <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
//           ${svg}
//         </div>
//         ${
//           status === "active"
//             ? `
//           <div style="
//             position: absolute;
//             top: -5px;
//             right: -5px;
//             width: 12px;
//             height: 12px;
//             background-color: #34d399;
//             border: 2px solid white;
//             border-radius: 50%;
//             animation: pulse 2s infinite;
//           "></div>
//         `
//             : ""
//         }
//       </div>
//     `,
//     iconSize: [40, 40],
//     iconAnchor: [20, 20],
//     popupAnchor: [0, -20],
//     className: "device-marker",
//   });
// };

// const MapComponent = ({
//   devices = [],
//   selectedDevice,
//   onDeviceSelect,
//   showCoordinates = true,
//   geoFences = mockGeoFences,
// }) => {
//   const mapRef = useRef(null);
//   const mapInstanceRef = useRef(null);
//   const markersRef = useRef({});
//   const circlesRef = useRef({});
//   const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.006 });
//   const [ref, isInView] = useInView(0.1);
//   const [isFullscreen, setIsFullscreen] = useState(false);

//   // ✅ Initialize map
//   useEffect(() => {
//     if (!mapRef.current || mapInstanceRef.current) return;

//     const map = L.map(mapRef.current).setView([mapCenter.lat, mapCenter.lng], 13);

//     L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//       attribution: '&copy; OpenStreetMap contributors',
//       maxZoom: 19,
//       minZoom: 10,
//     }).addTo(map);

//     mapInstanceRef.current = map;

//     // Resize fix
//     const handleResize = () => {
//       setTimeout(() => {
//         map.invalidateSize();
//       }, 100);
//     };
//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//       map.remove();
//     };
//   }, []);

//   // ✅ Redraw on fullscreen toggle
//   useEffect(() => {
//     if (mapInstanceRef.current) {
//       setTimeout(() => {
//         mapInstanceRef.current.invalidateSize();
//       }, 300);
//     }
//   }, [isFullscreen]);

//   // ✅ Device markers update
//   useEffect(() => {
//     if (!mapInstanceRef.current) return;

//     Object.values(markersRef.current).forEach((marker) => marker.remove());
//     markersRef.current = {};

//     devices.forEach((device) => {
//       const marker = L.marker([device.lat, device.lng], {
//         icon: createDeviceMarker(device.status),
//       })
//         .bindPopup(
//           `
//           <div style="font-family: sans-serif; min-width: 200px;">
//             <strong style="font-size: 14px; color: #1f2937;">${device.name}</strong>
//             <div style="margin-top: 8px; font-size: 12px; color: #6b7280;">
//               <p style="margin: 4px 0;"><strong>Status:</strong> 
//                 <span style="color: ${
//                   device.status === "active" ? "#10b981" : "#9ca3af"
//                 };">${device.status.toUpperCase()}</span></p>
//               <p style="margin: 4px 0;"><strong>Coordinates:</strong> ${device.lat.toFixed(
//                 4
//               )}, ${device.lng.toFixed(4)}</p>
//               <p style="margin: 4px 0;"><strong>Speed:</strong> ${device.speed} mph</p>
//               <p style="margin: 4px 0;"><strong>Battery:</strong> 
//                 <span style="color: ${
//                   device.battery > 50 ? "#10b981" : "#ef4444"
//                 };">${device.battery}%</span></p>
//             </div>
//           </div>
//         `,
//           { maxWidth: 250 }
//         )
//         .addTo(mapInstanceRef.current);

//       marker.on("click", () => {
//         onDeviceSelect?.(device.id);
//         setMapCenter({ lat: device.lat, lng: device.lng });
//         mapInstanceRef.current.setView([device.lat, device.lng], 15);
//         marker.openPopup();
//       });

//       if (selectedDevice === device.id) {
//         marker.openPopup();
//         mapInstanceRef.current.setView([device.lat, device.lng], 15);
//       }

//       markersRef.current[device.id] = marker;
//     });
//   }, [devices, selectedDevice, onDeviceSelect]);

//   // ✅ Geofence circles
//   useEffect(() => {
//     if (!mapInstanceRef.current) return;

//     Object.values(circlesRef.current).forEach((circle) => circle.remove());
//     circlesRef.current = {};

//     geoFences.forEach((fence) => {
//       const circle = L.circle([fence.lat, fence.lng], {
//         color: fence.active ? "#a78bfa" : "#d1d5db",
//         fillColor: fence.active ? "#c4b5fd" : "#e5e7eb",
//         fillOpacity: 0.3,
//         weight: 2,
//         radius: fence.radius,
//       })
//         .bindPopup(
//           `
//           <div style="font-family: sans-serif; min-width: 180px;">
//             <strong style="font-size: 14px; color: #1f2937;">${fence.name}</strong>
//             <div style="margin-top: 8px; font-size: 12px; color: #6b7280;">
//               <p style="margin: 4px 0;"><strong>Radius:</strong> ${fence.radius}m</p>
//               <p style="margin: 4px 0;"><strong>Coordinates:</strong> ${fence.lat.toFixed(
//                 4
//               )}, ${fence.lng.toFixed(4)}</p>
//               <p style="margin: 4px 0;"><strong>Status:</strong> 
//                 <span style="color: ${fence.active ? "#10b981" : "#9ca3af"};">
//                   ${fence.active ? "ACTIVE" : "INACTIVE"}
//                 </span></p>
//             </div>
//           </div>
//         `,
//           { maxWidth: 220 }
//         )
//         .addTo(mapInstanceRef.current);

//       circlesRef.current[fence.id] = circle;
//     });
//   }, [geoFences]);

//   return (
//     <div
//       ref={ref}
//       className={`relative w-full h-full transform transition-all duration-1000 ${
//         isInView ? "scale-100 opacity-100" : "scale-95 opacity-0"
//       } ${isFullscreen ? "fixed inset-0 z-50" : ""}`}
//     >
//       {/* Map container */}
//       <div
//         ref={mapRef}
//         className="w-full h-full rounded-xl border border-white/20 shadow-2xl"
//         style={{ minHeight: isFullscreen ? "100vh" : "100%" }}
//       />

//       {/* Coordinates panel */}
//       {showCoordinates && (
//         <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-white/30 p-4 rounded-2xl shadow-lg z-[400] min-w-56 transition-all duration-500 hover:bg-white">
//           <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
//             <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-2">
//               <Navigation className="w-4 h-4 text-white" />
//             </div>
//             Live Coordinates
//           </h4>
//           <div className="text-xs space-y-2">
//             <div className="flex justify-between items-center p-2 bg-gray-100 rounded-lg">
//               <span className="text-gray-600 font-medium">Latitude:</span>
//               <span className="font-mono text-gray-800 bg-white px-2 py-1 rounded border border-gray-300">
//                 {mapCenter.lat.toFixed(6)}
//               </span>
//             </div>
//             <div className="flex justify-between items-center p-2 bg-gray-100 rounded-lg">
//               <span className="text-gray-600 font-medium">Longitude:</span>
//               <span className="font-mono text-gray-800 bg-white px-2 py-1 rounded border border-gray-300">
//                 {mapCenter.lng.toFixed(6)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Map controls */}
//       <div className="absolute top-4 right-4 flex flex-col gap-2 z-[400]">
//         <button
//           onClick={() => setIsFullscreen(!isFullscreen)}
//           className="p-3 bg-white/90 hover:bg-white text-gray-800 rounded-lg shadow-lg transition-all duration-300 hover:scale-110 border border-white/30"
//           title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
//         >
//           {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
//         </button>
//         {isFullscreen && (
//           <button
//             onClick={() => setIsFullscreen(false)}
//             className="p-3 bg-white/90 hover:bg-white text-gray-800 rounded-lg shadow-lg transition-all duration-300 hover:scale-110 border border-white/30"
//             title="Close"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         )}
//       </div>

//       {/* Legend */}
//       <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md border border-white/30 p-4 rounded-2xl shadow-lg z-[400] max-w-xs">
//         <h4 className="text-sm font-semibold text-gray-800 mb-3">Map Legend</h4>
//         <div className="space-y-2 text-xs">
//           <div className="flex items-center gap-2">
//             <div className="w-4 h-4 rounded-full bg-green-400 border-2 border-white"></div>
//             <span className="text-gray-600">Active Device</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="w-4 h-4 rounded-full bg-gray-400 border-2 border-white"></div>
//             <span className="text-gray-600">Inactive Device</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="w-4 h-4 rounded-full bg-purple-300 border-2 border-purple-500"></div>
//             <span className="text-gray-600">Geofence Zone</span>
//           </div>
//         </div>
//       </div>

//       {/* Device Count */}
//       <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md border border-white/30 p-3 rounded-2xl shadow-lg z-[400]">
//         <p className="text-xs text-gray-600">
//           <span className="font-semibold text-gray-800">{devices.length}</span> Devices Tracked
//         </p>
//       </div>

//       {/* Pulse animation */}
//       <style>{`
//         @keyframes pulse {
//           0%, 100% { opacity: 1; transform: scale(1); }
//           50% { opacity: 0.5; transform: scale(1.3); }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MapComponent;

import React, { useState, useEffect, useRef } from "react";
import { Navigation, X, Minimize2, Maximize2 } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ✅ Marker assets fix
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ✅ Mock geofences
const mockGeoFences = [
  { id: 1, name: "Downtown Zone", lat: 40.7128, lng: -74.006, radius: 500, active: true },
  { id: 2, name: "Warehouse Area", lat: 40.7589, lng: -73.9851, radius: 300, active: true },
];

// ✅ Marker icon generator
const createDeviceMarker = (status) => {
  const bg = status === "active" ? "#10b981" : "#9ca3af";
  const border = status === "active" ? "#059669" : "#6b7280";

  return L.divIcon({
    html: `
      <div style="position:relative;width:40px;height:40px;display:flex;align-items:center;justify-content:center;">
        <div style="background-color:${bg};border:3px solid white;border-bottom:5px solid ${border};
          border-radius:50% 50% 50% 0;width:100%;height:100%;transform:rotate(-45deg);
          box-shadow:0 4px 8px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;">
          <div style="transform:rotate(45deg);color:white;font-weight:bold;font-size:20px;text-shadow:0 2px 4px rgba(0,0,0,0.3);">📍</div>
        </div>
        ${
          status === "active"
            ? `<div style="position:absolute;top:-2px;right:-2px;width:14px;height:14px;background-color:#34d399;
                border:3px solid white;border-radius:50%;box-shadow:0 0 0 2px ${bg};
                animation:pulse 1.5s infinite;"></div>`
            : ""
        }
      </div>`,
    iconSize: [40, 50],
    iconAnchor: [20, 50],
    popupAnchor: [0, -40],
    className: "device-marker",
  });
};

// ✅ Geofence circle
const createGeofenceCircle = (fence) =>
  L.circle([fence.lat, fence.lng], {
    color: fence.active ? "#8b5cf6" : "#d1d5db",
    fillColor: fence.active ? "#a78bfa" : "#e5e7eb",
    fillOpacity: 0.25,
    weight: 2,
    radius: fence.radius,
    dashArray: fence.active ? null : "5,5",
  });

const MapComponent = ({
  devices = [],
  selectedDevice,
  onDeviceSelect = () => {},
  showCoordinates = true,
  geoFences = mockGeoFences,
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const circlesRef = useRef({});
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.006 });
  const [zoom, setZoom] = useState(13);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // ✅ Initialize map
  useEffect(() => {
    if (mapInstanceRef.current || !mapRef.current) return;
    
    const map = L.map(mapRef.current, { 
        zoomControl: true, // Re-enable the built-in control for simplicity
        // 🚨 CRUCIAL: Add a specific Leaflet option to control the map's Z-index
        // This ensures the tile pane sits above any default low-z-index background elements.
        pane: 'mapPane',
        preferCanvas: true 
    }).setView(
      [mapCenter.lat, mapCenter.lng],
      zoom
    );
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 19,
  // 🚨 CRITICAL FIX: Remove className="map-tiles" to ensure no conflict 
  // with Leaflet's internal CSS structure.
  // className: "map-tiles", 
}).addTo(map);

    mapInstanceRef.current = map;

    map.on("moveend", () => {
      const center = map.getCenter();
      setMapCenter({ lat: center.lat, lng: center.lng });
      setZoom(map.getZoom());
    });

    const handleResize = () => {
      if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Keep map responsive during fullscreen or scroll
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const refresh = () => map.invalidateSize();
    refresh();

    const observer = new ResizeObserver(refresh);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [isFullscreen]);

  // ✅ Device markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};

    devices.forEach((device) => {
      const marker = L.marker([device.lat, device.lng], {
        icon: createDeviceMarker(device.status),
      }).addTo(map);

      marker.bindPopup(`
        <div style="font-family:Segoe UI;font-size:13px;min-width:220px">
          <b>${device.name}</b><br/>
          <small>Status: <span style="color:${device.status === "active" ? "#10b981" : "#ef4444"}">
          ${device.status}</span></small><br/>
          Lat: ${device.lat.toFixed(5)}, Lng: ${device.lng.toFixed(5)}<br/>
          Speed: ${device.speed} mph<br/>Battery: ${device.battery}%
        </div>`);

      marker.on("click", () => {
        map.setView([device.lat, device.lng], 15, { animate: true });
        onDeviceSelect(device.id);
      });

      markersRef.current[device.id] = marker;
    });
  }, [devices]);

  // ✅ Geofences
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    Object.values(circlesRef.current).forEach((c) => map.removeLayer(c));
    circlesRef.current = {};

    geoFences.forEach((f) => {
      const circle = createGeofenceCircle(f).addTo(map);
      circle.bindPopup(`<b>${f.name}</b><br/>Radius: ${f.radius}m`);
      circlesRef.current[f.id] = circle;
    });
  }, [geoFences]);

  // ✅ Layout and styles
  const mapContainerClass = isFullscreen
    ? "w-full h-full bg-gray-50"
    : "w-full h-[550px] overflow-hidden rounded-xl border border-white/20 shadow-xl";

  return (
    <div className="relative w-full h-full">
      <div
        ref={mapRef}
        className={`${mapContainerClass} transition-all duration-300`}
      />

      {/* Fullscreen toggle */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-[510]">
        <button
          onClick={() => setIsFullscreen((v) => !v)}
          className="p-3 bg-white/95 hover:bg-white text-gray-700 rounded-lg shadow-lg border border-gray-200 transition-transform hover:scale-105"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 /> : <Maximize2 />}
        </button>
        {isFullscreen && (
          <button
            onClick={() => setIsFullscreen(false)}
            className="p-3 bg-white/95 hover:bg-white text-gray-700 rounded-lg shadow-lg border border-gray-200 transition-transform hover:scale-105"
          >
            <X />
          </button>
        )}
      </div>

      {/* Coordinates panel */}
      {showCoordinates && (
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-200 z-[510]">
          <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-2">
            <Navigation className="w-4 h-4 text-blue-500" /> Map Center
          </h4>
          <p className="text-xs text-gray-600">
            Lat: <span className="font-mono">{mapCenter.lat.toFixed(5)}</span>
            <br />
            Lng: <span className="font-mono">{mapCenter.lng.toFixed(5)}</span>
            <br />
            Zoom: {zoom}
          </p>
        </div>
      )}

      {/* Styles */}
      <style>{`
        @keyframes pulse {
          0%,100% { transform:scale(1); opacity:1; }
          50% { transform:scale(1.3); opacity:0.6; }
        }
        
        // 🚨 UPDATED LEAFLET CONTAINER STYLES 🚨
        .leaflet-container {
          width: 100%;
          height: 100%;
          z-index: 100; /* 👈 CRITICAL: Set a high z-index to stack above dashboard background */
          background-color: white; /* 👈 CRITICAL: Set a non-transparent background */
        }
        
        // Add a rule for the Leaflet tile pane as a secondary precaution
        .leaflet-pane.leaflet-tile-pane {
          z-index: 10;
        }

        body.fullscreen-active {
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default MapComponent;
