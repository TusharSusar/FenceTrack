import React from "react";
import { AlertTriangle, Clock, Check, X } from "lucide-react";
import useInView from "../hooks/useInView"; // Adjust path as needed

/**
 * Modern Alert Card Component
 */
const AlertCard = ({ alert, delay = 0 }) => {
  const [ref, isInView] = useInView(0.1);
  
  const severityConfig = {
    danger: {
      bg: 'from-red-500/20 to-red-600/20',
      border: 'border-red-400/40',
      icon: 'text-red-400',
      accent: 'bg-red-500'
    },
    warning: {
      bg: 'from-yellow-500/20 to-yellow-600/20',
      border: 'border-yellow-400/40',
      icon: 'text-yellow-400',
      accent: 'bg-yellow-500'
    },
    info: {
      bg: 'from-blue-500/20 to-blue-600/20',
      border: 'border-blue-400/40',
      icon: 'text-blue-400',
      accent: 'bg-blue-500'
    }
  };

  const config = severityConfig[alert.severity];

  return (
    <div 
      ref={ref}
      className={`bg-gradient-to-r ${config.bg} backdrop-blur-md border ${config.border} p-6 rounded-2xl shadow-xl transform transition-all duration-700 hover:scale-[1.02] ${
        isInView ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start space-x-4">
        <div className={`p-3 bg-white/20 backdrop-blur-sm rounded-2xl`}>
          <AlertTriangle className={`w-6 h-6 ${config.icon}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-white capitalize">{alert.type} Alert</h4>
            <div className={`w-2 h-2 rounded-full ${config.accent} animate-pulse`}></div>
          </div>
          <p className="text-gray-200 mb-3 leading-relaxed">{alert.message}</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300 flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {alert.time}
            </span>
            <div className="flex space-x-2">
              <button className="p-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-lg transition-colors duration-200">
                <Check className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-lg transition-colors duration-200">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertCard;