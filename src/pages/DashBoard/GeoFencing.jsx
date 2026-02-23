// ============================================
// Dashboard/GeoFencing.jsx
// ============================================

import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Plus } from "lucide-react";

const GeoFencing = () => {
  const { mockGeoFences } = useOutletContext();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white bg-gradient-to-r from-white to-gray-200 bg-clip-text">
            Geo-Fence Management
          </h2>
          <p className="text-gray-300 mt-2">
            Create and manage virtual boundaries for your devices
          </p>
        </div>
        <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium flex items-center shadow-lg transform hover:scale-105">
          <Plus className="w-5 h-5 mr-2" />
          New Geo-Fence
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockGeoFences.map((fence, index) => (
          <div
            key={fence.id}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-6 transform transition-all duration-300 hover:scale-102"
          >
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xl font-semibold text-white">
                {fence.name}
              </h4>
              <div
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  fence.active
                    ? "bg-green-500/20 text-green-400 border border-green-400/30"
                    : "bg-gray-500/20 text-gray-400 border border-gray-400/30"
                }`}
              >
                {fence.active ? "Active" : "Inactive"}
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-gray-300 text-sm mb-1">Radius</div>
                  <div className="text-white font-semibold text-lg">
                    {fence.radius}m
                  </div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-gray-300 text-sm mb-1">Status</div>
                  <div className="flex items-center">
                    <div
                      className={`w-2 h-2 rounded-full mr-2 ${
                        fence.active ? "bg-green-400" : "bg-gray-400"
                      }`}
                    ></div>
                    <span className="text-white font-semibold">
                      {fence.active ? "Monitoring" : "Disabled"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-gray-300 text-sm mb-2">Coordinates</div>
                <div className="font-mono text-white text-sm">
                  <div>Lat: {fence.lat.toFixed(6)}</div>
                  <div>Lng: {fence.lng.toFixed(6)}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex space-x-3">
              <button className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 font-medium">
                Edit
              </button>
              <button className="flex-1 py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 font-medium">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeoFencing;