// // ============================================
// // Dashboard/DashboardOverview.jsx
// // ============================================

// import React from "react";
// import { useOutletContext } from "react-router-dom";
// import { MapPin, Users, Bell, History, Wifi, AlertTriangle } from "lucide-react";
// import StatsCard from "../../components/UI/StatsCard";
// import MapComponent from "../../components/MapComponent";
// import DeviceCard from "../../components/DeviceCard";
// import AlertCard from "../../components/UI/AlertCard";

// const DashboardOverview = () => {
//   const { devices, alerts, mockGeoFences, selectedDevice, setSelectedDevice, activeDevicesCount } = useOutletContext();

//   return (
//     <div className="space-y-8">
//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatsCard
//           icon={Users}
//           title="Active Devices"
//           value={activeDevicesCount}
//           color="from-blue-500 to-blue-600"
//           delay={0}
//         />
//         <StatsCard
//           icon={Bell}
//           title="Total Alerts"
//           value={alerts.length}
//           color="from-red-500 to-red-600"
//           delay={100}
//         />
//         <StatsCard
//           icon={History}
//           title="History Points"
//           value="1,247"
//           color="from-purple-500 to-purple-600"
//           delay={200}
//         />
//         <StatsCard
//           icon={Wifi}
//           title="System Uptime"
//           value="99.9%"
//           color="from-green-500 to-green-600"
//           delay={300}
//         />
//       </div>

//       {/* Map and Device List */}
//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
//         <div className="xl:col-span-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
//           <div className="p-6 border-b border-white/20">
//             <h3 className="text-xl font-semibold text-white flex items-center">
//               <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
//                 <MapPin className="w-5 h-5 text-white" />
//               </div>
//               Live GPS Tracking Map
//             </h3>
//             <p className="text-gray-300 text-sm mt-1">
//               Real-time device locations with coordinates
//             </p>
//           </div>
//           <div className="h-96 p-6">
//             <MapComponent
//               devices={devices}
//               geoFences={mockGeoFences}
//               selectedDevice={selectedDevice}
//               onDeviceSelect={setSelectedDevice}
//               showCoordinates={true}
//               historyPoints={[]}
//             />
//           </div>
//         </div>

//         <div className="space-y-6">
//           <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
//             <div className="p-6 border-b border-white/20">
//               <h3 className="text-xl font-semibold text-white flex items-center">
//                 <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
//                   <Users className="w-5 h-5 text-white" />
//                 </div>
//                 Device Status
//               </h3>
//             </div>
//             <div className="p-6 space-y-4">
//               {devices.map((device, index) => (
//                 <DeviceCard
//                   key={device.id}
//                   device={device}
//                   isSelected={selectedDevice === device.id}
//                   onSelect={setSelectedDevice}
//                   delay={index * 100}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Alerts Section */}
//       <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
//         <div className="p-6 border-b border-white/20">
//           <div className="flex items-center justify-between">
//             <h3 className="text-xl font-semibold text-white flex items-center">
//               <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-600 rounded-lg flex items-center justify-center mr-3">
//                 <AlertTriangle className="w-5 h-5 text-white" />
//               </div>
//               Recent Alerts
//             </h3>
//             <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-sm font-medium">
//               View All
//             </button>
//           </div>
//         </div>
//         <div className="p-6 space-y-4">
//           {alerts.map((alert, index) => (
//             <AlertCard
//               key={alert.id}
//               alert={alert}
//               delay={index * 100}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardOverview;

// ============================================
// Dashboard/DashboardOverview.jsx
// ============================================

import React from "react";
import { useOutletContext } from "react-router-dom";
import {
  MapPin,
  Users,
  Bell,
  History,
  Wifi,
  AlertTriangle,
} from "lucide-react";
import StatsCard from "../../components/UI/StatsCard";
import MapComponent from "../../components/MapComponent"; // ✅ Updated MapComponent import
import DeviceCard from "../../components/DeviceCard";
import AlertCard from "../../components/UI/AlertCard";

const DashboardOverview = () => {
  const {
    devices,
    alerts,
    mockGeoFences,
    selectedDevice,
    setSelectedDevice,
    activeDevicesCount,
  } = useOutletContext();

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon={Users}
          title="Active Devices"
          value={activeDevicesCount}
          color="from-blue-500 to-blue-600"
          delay={0}
        />
        <StatsCard
          icon={Bell}
          title="Total Alerts"
          value={alerts.length}
          color="from-red-500 to-red-600"
          delay={100}
        />
        <StatsCard
          icon={History}
          title="History Points"
          value="1,247"
          color="from-purple-500 to-purple-600"
          delay={200}
        />
        <StatsCard
          icon={Wifi}
          title="System Uptime"
          value="99.9%"
          color="from-green-500 to-green-600"
          delay={300}
        />
      </div>

      {/* Map and Device List */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
          <div className="p-6 border-b border-white/20">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              Live GPS Tracking Map
            </h3>
            <p className="text-gray-300 text-sm mt-1">
              Real-time device locations with coordinates
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 h-full">
            <div className="flex-1 min-h-[600px]">
              <MapComponent />
            </div>
          </div>

          {/* ✅ Updated MapComponent usage */}
          {/* <div className="h-50 p-6">
            <MapComponent
              devices={devices}
              geoFences={mockGeoFences}
              selectedDevice={selectedDevice}
              onDeviceSelect={setSelectedDevice}
              showCoordinates={true}
              historyPoints={[]}
            />
          </div> */}
        </div>

        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
            <div className="p-6 border-b border-white/20">
              <h3 className="text-xl font-semibold text-white flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="w-5 h-5 text-white" />
                </div>
                Device Status
              </h3>
            </div>
            <div className="p-6 space-y-4">
              {devices.map((device, index) => (
                <DeviceCard
                  key={device.id}
                  device={device}
                  isSelected={selectedDevice === device.id}
                  onSelect={setSelectedDevice}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-600 rounded-lg flex items-center justify-center mr-3">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              Recent Alerts
            </h3>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-sm font-medium">
              View All
            </button>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {alerts.map((alert, index) => (
            <AlertCard key={alert.id} alert={alert} delay={index * 100} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
