// import React, { useState } from "react";
// import {
//   MapPin,
//   Shield,
//   Settings,
//   Play,
//   Pause,
//   Plus,
//   Bell,
//   Activity,
//   Users,
//   Clock,
//   AlertTriangle,
//   Check,
//   X,
//   Info,
//   History,
//   Navigation,
//   Save,
//   Trash2,
//   Menu,
//   Eye,
//   ArrowRight,
//   Wifi,
//   Zap,
// } from "lucide-react";
// import StatsCard from "./UI/StatsCard";
// import MapComponent from "./MapComponent";
// import DeviceCard from "./DeviceCard";
// import AlertCard from "./UI/AlertCard";

// const mockDevices = [
//   {
//     id: 1,
//     name: "Vehicle Alpha",
//     lat: 40.7128,
//     lng: -74.006,
//     status: "active",
//     battery: 85,
//     speed: 45,
//   },
//   {
//     id: 2,
//     name: "Delivery Truck B",
//     lat: 40.7589,
//     lng: -73.9851,
//     status: "active",
//     battery: 72,
//     speed: 32,
//   },
//   {
//     id: 3,
//     name: "Service Van C",
//     lat: 40.7282,
//     lng: -73.7949,
//     status: "inactive",
//     battery: 45,
//     speed: 0,
//   },
// ];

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

// const mockAlerts = [
//   {
//     id: 1,
//     type: "geofence",
//     message: "Vehicle Alpha exited Downtown Zone",
//     time: "2 min ago",
//     severity: "warning",
//   },
//   {
//     id: 2,
//     type: "speed",
//     message: "Delivery Truck B exceeded speed limit",
//     time: "5 min ago",
//     severity: "danger",
//   },
//   {
//     id: 3,
//     type: "battery",
//     message: "Service Van C low battery warning",
//     time: "10 min ago",
//     severity: "info",
//   },
// ];

// /**
//  * Main Dashboard Component
//  */
// const SmartGPSDashboard = () => {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [isTracking, setIsTracking] = useState(true);
//   const [selectedDevice, setSelectedDevice] = useState(null);
//   const [sidebarActive, setSidebarActive] = useState(false);
//   const [devices] = useState(mockDevices);
//   const [alerts] = useState(mockAlerts);

//   // Sidebar navigation
//   const sidebarItems = [
//     {
//       id: "dashboard",
//       icon: Activity,
//       label: "Dashboard",
//       gradient: "from-blue-500 to-purple-600",
//     },
//     {
//       id: "history",
//       icon: History,
//       label: "History",
//       gradient: "from-green-500 to-teal-600",
//     },
//     {
//       id: "geofencing",
//       icon: Shield,
//       label: "Geo-Fencing",
//       gradient: "from-purple-500 to-pink-600",
//     },
//     {
//       id: "alerts",
//       icon: Bell,
//       label: "Alerts",
//       gradient: "from-red-500 to-orange-600",
//     },
//     {
//       id: "settings",
//       icon: Settings,
//       label: "Settings",
//       gradient: "from-gray-500 to-gray-600",
//     },
//   ];

//   const activeDevicesCount = devices.filter(
//     (d) => d.status === "active"
//   ).length;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 overflow-x-hidden">
//       {/* Animated Background Pattern */}
//       <div className="fixed inset-0 opacity-10">
//         {[...Array(50)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Mobile Sidebar Overlay (Rest of the component's original logic follows) */}
//       {sidebarActive && (
//         <div
//           className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
//           onClick={() => setSidebarActive(false)}
//         >
//           <div
//             className="w-80 h-full bg-white/10 backdrop-blur-xl border-r border-white/20 p-6"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center justify-between mb-8">
//               <h1 className="text-2xl font-bold text-white flex items-center">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
//                   <MapPin className="w-6 h-6 text-white" />
//                 </div>
//                 FenceTrack
//               </h1>
//               <button
//                 onClick={() => setSidebarActive(false)}
//                 className="text-white hover:text-gray-300"
//               >
//                 <X className="w-6 h-6" />
//               </button>
//             </div>

//             <nav className="space-y-3">
//               {sidebarItems.map((item) => (
//                 <button
//                   key={item.id}
//                   onClick={() => {
//                     setActiveTab(item.id);
//                     setSidebarActive(false);
//                   }}
//                   className={`w-full flex items-center px-4 py-3 text-left rounded-2xl transition-all duration-300 ${
//                     activeTab === item.id
//                       ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg scale-105`
//                       : "text-gray-300 hover:bg-white/10 hover:text-white"
//                   }`}
//                 >
//                   <item.icon className="w-5 h-5 mr-3" />
//                   {item.label}
//                 </button>
//               ))}
//             </nav>
//           </div>
//         </div>
//       )}

//       {/* Desktop Sidebar */}
//       <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-80 lg:flex-col">
//         <div className="flex-1 flex flex-col min-h-0 bg-white/10 backdrop-blur-xl border-r border-white/20">
//           <div className="p-6 border-b border-white/20">
//             <h1 className="text-2xl font-bold text-white flex items-center">
//               <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
//                 <MapPin className="w-6 h-6 text-white" />
//               </div>
//               FenceTrack
//             </h1>
//             <p className="text-gray-300 text-sm mt-2">
//               Real-time GPS tracking dashboard
//             </p>
//           </div>

//           <nav className="flex-1 px-6 py-6 space-y-3">
//             {sidebarItems.map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => setActiveTab(item.id)}
//                 className={`w-full flex items-center px-4 py-3 text-left rounded-2xl transition-all duration-300 transform hover:scale-105 ${
//                   activeTab === item.id
//                     ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg scale-105`
//                     : "text-gray-300 hover:bg-white/10 hover:text-white"
//                 }`}
//               >
//                 <item.icon className="w-5 h-5 mr-3" />
//                 {item.label}
//               </button>
//             ))}
//           </nav>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="lg:pl-80 flex-1 flex flex-col">
//         {/* Header */}
//         <header className="bg-white/10 backdrop-blur-md border-b border-white/20 px-4 sm:px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center space-x-4">
//               <button
//                 onClick={() => setSidebarActive(true)}
//                 className="lg:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors"
//               >
//                 <Menu className="w-6 h-6" />
//               </button>

//               <div>
//                 <h2 className="text-2xl font-bold text-white capitalize bg-gradient-to-r from-white to-gray-200 bg-clip-text">
//                   {activeTab}
//                 </h2>
//                 {isTracking && (
//                   <div className="flex items-center mt-1">
//                     <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
//                     <span className="text-sm text-green-400 font-medium">
//                       Live Tracking Active
//                     </span>
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="flex items-center space-x-3">
//               <button
//                 onClick={() => setIsTracking(!isTracking)}
//                 className={`flex items-center justify-center px-4 py-2 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
//                   isTracking
//                     ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg"
//                     : "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
//                 }`}
//               >
//                 {isTracking ? (
//                   <Pause className="w-4 h-4 sm:mr-2" />
//                 ) : (
//                   <Play className="w-4 h-4 sm:mr-2" />
//                 )}
//                 <span className="hidden sm:inline">
//                   {isTracking ? "Stop" : "Start"} Tracking
//                 </span>
//               </button>

//               <button className="p-2 text-white hover:bg-white/10 rounded-xl transition-colors">
//                 <Bell className="w-5 h-5" />
//               </button>
//             </div>
//           </div>
//         </header>

//         {/* Dashboard Content */}
//         <main className="flex-1 overflow-auto p-4 sm:p-6">
//           {activeTab === "dashboard" && (
//             <div className="space-y-8">
//               {/* Stats Cards */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 <StatsCard
//                   icon={Users}
//                   title="Active Devices"
//                   value={activeDevicesCount}
//                   color="from-blue-500 to-blue-600"
//                   delay={0}
//                 />
//                 <StatsCard
//                   icon={Bell}
//                   title="Total Alerts"
//                   value={alerts.length}
//                   color="from-red-500 to-red-600"
//                   delay={100}
//                 />
//                 <StatsCard
//                   icon={History}
//                   title="History Points"
//                   value="1,247"
//                   color="from-purple-500 to-purple-600"
//                   delay={200}
//                 />
//                 <StatsCard
//                   icon={Wifi}
//                   title="System Uptime"
//                   value="99.9%"
//                   color="from-green-500 to-green-600"
//                   delay={300}
//                 />
//               </div>

//               {/* Map and Device List */}
//               <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
//                 <div className="xl:col-span-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
//                   <div className="p-6 border-b border-white/20">
//                     <h3 className="text-xl font-semibold text-white flex items-center">
//                       <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
//                         <MapPin className="w-5 h-5 text-white" />
//                       </div>
//                       Live GPS Tracking Map
//                     </h3>
//                     <p className="text-gray-300 text-sm mt-1">
//                       Real-time device locations with coordinates
//                     </p>
//                   </div>
//                   <div className="h-96 p-6">
//                     <MapComponent
//                       devices={devices}
//                       geoFences={mockGeoFences}
//                       selectedDevice={selectedDevice}
//                       onDeviceSelect={setSelectedDevice}
//                       showCoordinates={true}
//                       historyPoints={[]}
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-6">
//                   <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
//                     <div className="p-6 border-b border-white/20">
//                       <h3 className="text-xl font-semibold text-white flex items-center">
//                         <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
//                           <Activity className="w-5 h-5 text-white" />
//                         </div>
//                         Device Status
//                       </h3>
//                     </div>
//                     <div className="p-6 space-y-4">
//                       {devices.map((device, index) => (
//                         <DeviceCard
//                           key={device.id}
//                           device={device}
//                           isSelected={selectedDevice === device.id}
//                           onSelect={setSelectedDevice}
//                           delay={index * 100}
//                         />
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Alerts Section */}
//               <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
//                 <div className="p-6 border-b border-white/20">
//                   <div className="flex items-center justify-between">
//                     <h3 className="text-xl font-semibold text-white flex items-center">
//                       <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-600 rounded-lg flex items-center justify-center mr-3">
//                         <AlertTriangle className="w-5 h-5 text-white" />
//                       </div>
//                       Recent Alerts
//                     </h3>
//                     <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-sm font-medium">
//                       View All
//                     </button>
//                   </div>
//                 </div>
//                 <div className="p-6 space-y-4">
//                   {alerts.map((alert, index) => (
//                     <AlertCard
//                       key={alert.id}
//                       alert={alert}
//                       delay={index * 100}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeTab === "history" && (
//             <div className="space-y-8">
//               <div className="text-center">
//                 <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text">
//                   Location History
//                 </h2>
//                 <p className="text-gray-300">
//                   Track and analyze device movement patterns over time
//                 </p>
//               </div>

//               <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
//                 <div className="text-center py-20">
//                   <History className="w-20 h-20 text-gray-400 mx-auto mb-4" />
//                   <h3 className="text-xl font-semibold text-white mb-2">
//                     History Feature
//                   </h3>
//                   <p className="text-gray-300">
//                     Select a device to view its detailed location history and
//                     movement patterns.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeTab === "geofencing" && (
//             <div className="space-y-8">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <div>
//                   <h2 className="text-3xl font-bold text-white bg-gradient-to-r from-white to-gray-200 bg-clip-text">
//                     Geo-Fence Management
//                   </h2>
//                   <p className="text-gray-300 mt-2">
//                     Create and manage virtual boundaries for your devices
//                   </p>
//                 </div>
//                 <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium flex items-center shadow-lg transform hover:scale-105">
//                   <Plus className="w-5 h-5 mr-2" />
//                   New Geo-Fence
//                 </button>
//               </div>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 {mockGeoFences.map((fence, index) => (
//                   <div
//                     key={fence.id}
//                     className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 transform transition-all duration-300 hover:scale-102"
//                   >
//                     <div className="flex items-center justify-between mb-6">
//                       <h4 className="text-xl font-semibold text-white">
//                         {fence.name}
//                       </h4>
//                       <div
//                         className={`px-3 py-1 rounded-full text-sm font-medium ${
//                           fence.active
//                             ? "bg-green-500/20 text-green-400 border border-green-400/30"
//                             : "bg-gray-500/20 text-gray-400 border border-gray-400/30"
//                         }`}
//                       >
//                         {fence.active ? "Active" : "Inactive"}
//                       </div>
//                     </div>

//                     <div className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
//                           <div className="text-gray-300 text-sm mb-1">
//                             Radius
//                           </div>
//                           <div className="text-white font-semibold text-lg">
//                             {fence.radius}m
//                           </div>
//                         </div>
//                         <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
//                           <div className="text-gray-300 text-sm mb-1">
//                             Status
//                           </div>
//                           <div className="flex items-center">
//                             <div
//                               className={`w-2 h-2 rounded-full mr-2 ${
//                                 fence.active ? "bg-green-400" : "bg-gray-400"
//                               }`}
//                             ></div>
//                             <span className="text-white font-semibold">
//                               {fence.active ? "Monitoring" : "Disabled"}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
//                         <div className="text-gray-300 text-sm mb-2">
//                           Coordinates
//                         </div>
//                         <div className="font-mono text-white text-sm">
//                           <div>Lat: {fence.lat.toFixed(6)}</div>
//                           <div>Lng: {fence.lng.toFixed(6)}</div>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="mt-6 flex space-x-3">
//                       <button className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-medium">
//                         Edit
//                       </button>
//                       <button className="flex-1 py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 font-medium">
//                         Delete
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {activeTab === "alerts" && (
//             <div className="space-y-8">
//               <div className="text-center">
//                 <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text">
//                   Alert Center
//                 </h2>
//                 <p className="text-gray-300">
//                   Monitor and manage all system alerts and notifications
//                 </p>
//               </div>

//               <div className="grid gap-6">
//                 {alerts.map((alert, index) => (
//                   <AlertCard key={alert.id} alert={alert} delay={index * 150} />
//                 ))}
//               </div>
//             </div>
//           )}

//           {activeTab === "settings" && (
//             <div className="space-y-8">
//               <div className="text-center">
//                 <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text">
//                   System Settings
//                 </h2>
//                 <p className="text-gray-300">
//                   Configure your tracking preferences and system options
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                 <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
//                   <h4 className="text-xl font-semibold text-white mb-6 flex items-center">
//                     <Settings className="w-6 h-6 mr-3" />
//                     Tracking Settings
//                   </h4>
//                   <div className="space-y-6">
//                     {[
//                       { label: "Real-time updates", enabled: true },
//                       { label: "Alert notifications", enabled: true },
//                       { label: "Show coordinates on map", enabled: true },
//                       { label: "History trail visibility", enabled: false },
//                     ].map((setting, index) => (
//                       <div
//                         key={index}
//                         className="flex justify-between items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm"
//                       >
//                         <span className="text-gray-200 font-medium">
//                           {setting.label}
//                         </span>
//                         <button
//                           className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
//                             setting.enabled
//                               ? "bg-gradient-to-r from-blue-500 to-purple-600"
//                               : "bg-gray-600"
//                           }`}
//                         >
//                           <div
//                             className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-300 ${
//                               setting.enabled
//                                 ? "translate-x-8"
//                                 : "translate-x-1"
//                             }`}
//                           ></div>
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
//                   <h4 className="text-xl font-semibold text-white mb-6 flex items-center">
//                     <Shield className="w-6 h-6 mr-3" />
//                     Data Management
//                   </h4>
//                   <div className="space-y-4">
//                     {[
//                       { label: "Export Location History", icon: ArrowRight },
//                       { label: "Clear All History", icon: Trash2 },
//                       { label: "Backup Settings", icon: Save },
//                       { label: "Privacy Settings", icon: Eye },
//                     ].map((action, index) => (
//                       <button
//                         key={index}
//                         className="w-full flex items-center justify-between p-4 text-left text-gray-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 backdrop-blur-sm"
//                       >
//                         <span className="font-medium">{action.label}</span>
//                         <action.icon className="w-5 h-5" />
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default SmartGPSDashboard;

//! After New Router Setup 
// ============================================
// SmartGPSDashboard.jsx - Updated with Outlet
// ============================================

import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  Shield,
  Settings,
  Play,
  Pause,
  Bell,
  Activity,
  X,
  History,
  Menu,
} from "lucide-react";

const mockDevices = [
  {
    id: 1,
    name: "Vehicle Alpha",
    lat: 40.7128,
    lng: -74.006,
    status: "active",
    battery: 85,
    speed: 45,
  },
  {
    id: 2,
    name: "Delivery Truck B",
    lat: 40.7589,
    lng: -73.9851,
    status: "active",
    battery: 72,
    speed: 32,
  },
  {
    id: 3,
    name: "Service Van C",
    lat: 40.7282,
    lng: -73.7949,
    status: "inactive",
    battery: 45,
    speed: 0,
  },
];

const mockGeoFences = [
  {
    id: 1,
    name: "Downtown Zone",
    lat: 40.7128,
    lng: -74.006,
    radius: 500,
    active: true,
  },
  {
    id: 2,
    name: "Warehouse Area",
    lat: 40.7589,
    lng: -73.9851,
    radius: 300,
    active: true,
  },
];

const mockAlerts = [
  {
    id: 1,
    type: "geofence",
    message: "Vehicle Alpha exited Downtown Zone",
    time: "2 min ago",
    severity: "warning",
  },
  {
    id: 2,
    type: "speed",
    message: "Delivery Truck B exceeded speed limit",
    time: "5 min ago",
    severity: "danger",
  },
  {
    id: 3,
    type: "battery",
    message: "Service Van C low battery warning",
    time: "10 min ago",
    severity: "info",
  },
];

const SmartGPSDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isTracking, setIsTracking] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [sidebarActive, setSidebarActive] = useState(false);
  const [devices] = useState(mockDevices);
  const [alerts] = useState(mockAlerts);

  // Get active tab from location pathname
  const getActiveTab = () => {
    const path = location.pathname.replace("/dashboard", "").replace("/", "");
    return path || "dashboard";
  };

  const activeTab = getActiveTab();

  // Sidebar navigation
  const sidebarItems = [
    {
      id: "dashboard",
      icon: Activity,
      label: "Dashboard",
      gradient: "from-blue-500 to-purple-600",
      path: "/dashboard",
    },
    {
      id: "history",
      icon: History,
      label: "History",
      gradient: "from-green-500 to-teal-600",
      path: "/dashboard/history",
    },
    {
      id: "geofencing",
      icon: Shield,
      label: "Geo-Fencing",
      gradient: "from-purple-500 to-pink-600",
      path: "/dashboard/geofencing",
    },
    {
      id: "alerts",
      icon: Bell,
      label: "Alerts",
      gradient: "from-red-500 to-orange-600",
      path: "/dashboard/alerts",
    },
    {
      id: "settings",
      icon: Settings,
      label: "Settings",
      gradient: "from-gray-500 to-gray-600",
      path: "/dashboard/settings",
    },
  ];

  const activeDevicesCount = devices.filter(
    (d) => d.status === "active"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 overflow-x-hidden">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-10">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarActive && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarActive(false)}
        >
          <div
            className="w-80 h-full bg-white/10 backdrop-blur-xl border-r border-white/20 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-bold text-white flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                FenceTrack
              </h1>
              <button
                onClick={() => setSidebarActive(false)}
                className="text-white hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-3">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path);
                    setSidebarActive(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-2xl transition-all duration-300 ${
                    activeTab === item.id
                      ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg scale-105`
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-80 lg:flex-col">
        <div className="flex-1 flex flex-col min-h-0 bg-white/10 backdrop-blur-xl border-r border-white/20">
          <div className="p-6 border-b border-white/20">
            <h1 className="text-2xl font-bold text-white flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              FenceTrack
            </h1>
            <p className="text-gray-300 text-sm mt-2">
              Real-time GPS tracking dashboard
            </p>
          </div>

          <nav className="flex-1 px-6 py-6 space-y-3">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === item.id
                    ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg scale-105`
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-80 flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white/10 backdrop-blur-md border-b border-white/20 px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarActive(true)}
                className="lg:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div>
                <h2 className="text-2xl font-bold text-white capitalize bg-gradient-to-r from-white to-gray-200 bg-clip-text">
                  {activeTab}
                </h2>
                {isTracking ? (
                  <div className="flex items-center mt-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                    <span className="text-sm text-green-400 font-medium">
                      Live Tracking Active
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center mt-1">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse mr-2"></div>
                    <span className="text-sm text-red-400 font-medium">
                      Live Tracking Inactive
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsTracking(!isTracking)}
                className={`flex items-center justify-center px-4 py-2 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
                  isTracking
                    ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg"
                    : "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
                }`}
              >
                {isTracking ? (
                  <Pause className="w-4 h-4 sm:mr-2" />
                ) : (
                  <Play className="w-4 h-4 sm:mr-2" />
                )}
                <span className="hidden cursor-pointer sm:inline">
                  {isTracking ? "Stop" : "Start"} Tracking
                </span>
              </button>

              <button className="p-2 text-white hover:bg-white/10 rounded-xl transition-colors">
                <Bell className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content - Using Outlet */}
        <main className="flex-1 overflow-auto p-4 sm:p-6">
          <Outlet context={{ devices, alerts, mockGeoFences, selectedDevice, setSelectedDevice, activeDevicesCount }} />
        </main>
      </div>
    </div>
  );
};

export default SmartGPSDashboard;
