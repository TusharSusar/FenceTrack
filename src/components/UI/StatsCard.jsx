// // Modern Stats Card Component
// const StatsCard = ({ icon: Icon, title, value, color, delay = 0 }) => {
//   const [ref, isInView] = useInView(0.1);
  
//   return (
//     <div 
//       ref={ref}
//       className={`bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition-all duration-300 hover:scale-102 hover:bg-white/20 ${
//         isInView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
//       }`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-sm text-gray-300 font-medium mb-2">{title}</p>
//           <p className="text-3xl font-bold text-white bg-gradient-to-r from-white to-gray-100 bg-clip-text">
//             {/*text-transparent*/}
//             {value}
//           </p>
//         </div>
//         <div className={`w-14 h-14 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300`}>
//           <Icon className="w-7 h-7 text-white" />
//         </div>
//       </div>
      
//       <div className="mt-4 flex items-center">
//         <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
//         <span className="text-sm text-green-400 font-medium">+12% from last week</span>
//       </div>
//     </div>
//   );
// };

// export default StatsCard;

import React from "react";
import { TrendingUp } from "lucide-react";
import useInView from "../hooks/useInView"; // Adjust path as needed

/**
 * Modern Stats Card Component
 */
const StatsCard = ({ icon: Icon, title, value, color, delay = 0 }) => {
  const [ref, isInView] = useInView(0.1);
  
  return (
    <div 
      ref={ref}
      className={`bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:shadow-2xl transform transition-all duration-300 hover:scale-102 hover:bg-white/20 ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-300 font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold text-white bg-gradient-to-r from-white to-gray-100 bg-clip-text">
            {value}
          </p>
        </div>
        <div className={`w-14 h-14 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center">
        <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
        <span className="text-sm text-green-400 font-medium">+12% from last week</span>
      </div>
    </div>
  );
};

export default StatsCard;