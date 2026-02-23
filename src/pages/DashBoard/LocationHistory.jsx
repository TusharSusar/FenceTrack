// ============================================
// Dashboard/LocationHistory.jsx
// ============================================

import React from "react";
import { History } from "lucide-react";

const LocationHistory = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text">
          Location History
        </h2>
        <p className="text-gray-300">
          Track and analyze device movement patterns over time
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6">
        <div className="text-center py-20">
          <History className="w-20 h-20 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            History Feature
          </h3>
          <p className="text-gray-300">
            Select a device to view its detailed location history and
            movement patterns.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationHistory;