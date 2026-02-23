//! Before New Router Setup
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import SmartGPSDashboard from "./components/SmartGPSDashboard";
// import Home from "./Home";
// import LoginPage from "./components/Login";
// import Product from "./components/Product";
// import './App.css';
// import NotFoundPage from "./pages/Error";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Home />,
//     errorElement: <NotFoundPage/>
//   },
//   {
//     path: "/dashboard",
//     element: <SmartGPSDashboard />,
//   },
//   {
//     path: "/login",
//     element: <LoginPage />,
//   },
//   {
//     path:'.products',
//     element:<Product/>
//   }
// ]);

// const App = () => {
//   return <RouterProvider router={router} />;
// };
// export default App;


// ! After New Router Setup

// App.jsx - Updated with Router Structure
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SmartGPSDashboard from "./components/SmartGPSDashboard";
import Home from "./Home";
import LoginPage from "./auth/Login";
import Product from "./components/Product";
import './App.css';
// import NotFoundPage from "./pages/Error";
import DashboardOverview from "./pages/DashBoard/DashBoardOverview";
import LocationHistory from "./pages/DashBoard/LocationHistory";
import GeoFencing from "./pages/DashBoard/GeoFencing";
import AlertCenter from "./pages/DashBoard/AlertCenter";
import Settings from "./pages/DashBoard/Settings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    // errorElement: <NotFoundPage/>
  },
  {
    path: "/dashboard",
    element: <SmartGPSDashboard />,
    children: [
      {
        index: true,
        element: <DashboardOverview />
      },
      {
        path: "history",
        element: <LocationHistory />
      },
      {
        path: "geofencing",
        element: <GeoFencing />
      },
      {
        path: "alerts",
        element: <AlertCenter />
      },
      {
        path: "settings",
        element: <Settings />
      }
    ]
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: '/products',
    element:<Product/>
  }
]);

const App = () => {
  return <RouterProvider router={router} />;
};
export default App;