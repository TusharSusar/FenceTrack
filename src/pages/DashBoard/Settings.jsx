// // ============================================
// // Dashboard/Settings.jsx
// // ============================================

// import React, { useState } from "react";
// import {
//   Settings as SettingsIcon,
//   Shield,
//   ArrowRight,
//   Trash2,
//   Save,
//   Eye,
// } from "lucide-react";

// const Settings = () => {
//   const [settings, setSettings] = useState([
//     { label: "Real-time updates", enabled: true },
//     { label: "Alert notifications", enabled: true },
//     { label: "Show coordinates on map", enabled: true },
//     { label: "History trail visibility", enabled: false },
//   ]);

//   const toggleSetting = (index) => {
//     const newSettings = [...settings];
//     newSettings[index].enabled = !newSettings[index].enabled;
//     setSettings(newSettings);
//   };

//   const Icon = action.icon;

//   return (
//     <div className="space-y-8">
//       <div className="text-center">
//         <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text">
//           System Settings
//         </h2>
//         <p className="text-gray-300">
//           Configure your tracking preferences and system options
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
//           <h4 className="text-xl font-semibold text-white mb-6 flex items-center">
//             <SettingsIcon className="w-6 h-6 mr-3" />
//             Tracking Settings
//           </h4>
//           <div className="space-y-6">
//             {settings.map((setting, index) => (
//               <div
//                 key={index}
//                 className="flex justify-between items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm"
//               >
//                 <span className="text-gray-200 font-medium">
//                   {setting.label}
//                 </span>
//                 <button
//                   onClick={() => toggleSetting(index)}
//                   className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
//                     setting.enabled
//                       ? "bg-gradient-to-r from-blue-500 to-purple-600"
//                       : "bg-gray-600"
//                   }`}
//                 >
//                   <div
//                     className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-300 ${
//                       setting.enabled ? "translate-x-8" : "translate-x-1"
//                     }`}
//                   ></div>
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
//           <h4 className="text-xl font-semibold text-white mb-6 flex items-center">
//             <Shield className="w-6 h-6 mr-3" />
//             Data Management
//           </h4>
//           <div className="space-y-4">
//             {[
//               { label: "Export Location History", icon: ArrowRight },
//               { label: "Clear All History", icon: Trash2 },
//               { label: "Backup Settings", icon: Save },
//               { label: "Privacy Settings", icon: Eye },
//             ].map((action, index) => {
//               const Icon = action.icon;
//               return (
//                 <button
//                   key={index}
//                   className="w-full flex items-center justify-between p-4 text-left text-gray-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 backdrop-blur-sm"
//                 >
//                   <span className="font-medium">{action.label}</span>
//                   <Icon className="w-5 h-5" />
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Settings;

import React, { useState } from "react";
import {
  Settings as SettingsIcon,
  Shield,
  ArrowRight,
  Trash2,
  Save,
  Eye,
} from "lucide-react";

const Settings = () => {
  const [settings, setSettings] = useState([
    { label: "Real-time updates", enabled: true },
    { label: "Alert notifications", enabled: true },
    { label: "Show coordinates on map", enabled: true },
    { label: "History trail visibility", enabled: false },
  ]);

  const toggleSetting = (index) => {
    const newSettings = [...settings];
    newSettings[index].enabled = !newSettings[index].enabled;
    setSettings(newSettings);
  };

  // --- FIX 1: Removed unused/undefined 'action' variable reference ---
  // The line 'const Icon = action.icon;' was causing an error and has been removed.
  // The 'Icon' variable is correctly defined and used inside the map function below.

  return (
    // --- FIX 2: Added padding and fixed height to the main container ---
    // The 'h-full p-10' classes ensure the content is visible and has a margin
    // away from the dashboard edges, which addresses the "not visible" issue.
    <div className="h-full p-10">
      <div className="space-y-8 max-w-6xl mx-auto"> 
        <div className="text-center">
          {/* FIX 3: Removed conflicting background class from h2 tag */}
          {/* bg-gradient-to-r... and bg-clip-text work better without a background for the whole div */}
          <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200">
            System Settings
          </h2>
          <p className="text-gray-300">
            Configure your tracking preferences and system options
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
            <h4 className="text-xl font-semibold text-white mb-6 flex items-center">
              <SettingsIcon className="w-6 h-6 mr-3 text-blue-400" />
              Tracking Settings
            </h4>
            <div className="space-y-6">
              {settings.map((setting, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-white/10 rounded-xl backdrop-blur-sm transition-shadow duration-200 hover:shadow-lg"
                >
                  <span className="text-gray-200 font-medium">
                    {setting.label}
                  </span>
                  <button
                    onClick={() => toggleSetting(index)}
                    className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                      setting.enabled
                        ? "bg-gradient-to-r from-blue-500 to-purple-600"
                        : "bg-gray-700" // Changed from gray-600 for better contrast
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-300 shadow ${
                        setting.enabled ? "translate-x-8" : "translate-x-1"
                      }`}
                    ></div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
            <h4 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Shield className="w-6 h-6 mr-3 text-green-400" />
              Data Management
            </h4>
            <div className="space-y-4">
              {[
                { label: "Export Location History", icon: ArrowRight },
                { label: "Clear All History", icon: Trash2 },
                { label: "Backup Settings", icon: Save },
                { label: "Privacy Settings", icon: Eye },
              ].map((action, index) => {
                const Icon = action.icon; // Correctly defining Icon within the map scope
                return (
                  <button
                    key={index}
                    className="w-full flex items-center justify-between p-4 text-left text-gray-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 backdrop-blur-sm"
                  >
                    <span className="font-medium">{action.label}</span>
                    <Icon className="w-5 h-5 ml-4" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;