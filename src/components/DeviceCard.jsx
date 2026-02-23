import React from "react";
import { Navigation, Zap, Battery } from "lucide-react";
import useInView from "./hooks/useInView";

/**
 * Modern Device Card Component
 */
const DeviceCard = ({ device, isSelected, onSelect, delay = 0 }) => {
  const [ref, isInView] = useInView(0.1);
  
  return (
    <div 
      ref={ref}
      className={`bg-white/10 backdrop-blur-md border rounded-2xl cursor-pointer transition-all duration-500 hover:scale-105 transform ${
        isSelected 
          ? "border-blue-400/60 bg-gradient-to-r from-blue-500/20 to-purple-500/20 shadow-2xl scale-105" 
          : "border-white/20 hover:border-white/40 hover:bg-white/20"
      } ${isInView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => onSelect(device.id)}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              device.status === 'active' 
                ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                : 'bg-gradient-to-r from-gray-400 to-gray-500'
            }`}>
              <span className="text-white font-bold text-lg">
                {device.name.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="text-white font-semibold">{device.name}</h3>
              <p className="text-gray-300 text-sm">ID: {device.id}</p>
            </div>
          </div>
          <div className={`w-4 h-4 rounded-full ${
            device.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
          }`}></div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-blue-400" />
              <span className="text-gray-300 text-sm">Location</span>
            </div>
            <span className="font-mono text-white text-xs bg-white/20 px-2 py-1 rounded">
              {device.lat.toFixed(4)}, {device.lng.toFixed(4)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-gray-300 text-sm">Speed</span>
              </div>
              <span className="text-white font-semibold">{device.speed} mph</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <Battery className="w-4 h-4 text-green-400" />
                <span className="text-gray-300 text-sm">Battery</span>
              </div>
              <span className={`font-semibold ${device.battery > 50 ? 'text-green-400' : 'text-red-400'}`}>
                {device.battery}%
              </span>
            </div>
          </div>

          <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r transition-all duration-1000 ${
                device.battery > 50 
                  ? 'from-green-400 to-emerald-500' 
                  : 'from-red-400 to-red-500'
              }`}
              style={{ width: `${device.battery}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceCard;