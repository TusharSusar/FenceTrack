// ============================================
// Dashboard/AlertCenter.jsx
// ============================================

import React from "react";
import { useOutletContext } from "react-router-dom";
import AlertCard from "../../components/UI/AlertCard";

const AlertCenter = () => {
  const { alerts } = useOutletContext();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text">
          Alert Center
        </h2>
        <p className="text-gray-300">
          Monitor and manage all system alerts and notifications
        </p>
      </div>

      <div className="grid gap-6">
        {alerts.map((alert, index) => (
          <AlertCard key={alert.id} alert={alert} delay={index * 150} />
        ))}
      </div>
    </div>
  );
};

export default AlertCenter;