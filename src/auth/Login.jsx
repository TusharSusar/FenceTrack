// import React, { useState, useEffect } from "react";
// import {
//   MapPin,
//   Eye,
//   EyeOff,
//   Lock,
//   User,
//   ArrowRight,
//   AlertCircle,
// } from "lucide-react";
// import AnimatedBackground from "../components/UI/AnimatedBackground";
// import Toast from "../components/UI/ToastNotification";
// import { useNavigate } from "react-router-dom";
// import { FcGoogle } from "react-icons/fc";
// import { FaFacebook } from "react-icons/fa";

// // Main Login Component
// const LoginPage = () => {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     rememberMe: false,
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [toast, setToast] = useState(null);
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   // Form validation
//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.username.trim()) {
//       newErrors.username = "Username or email is required";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle input changes
//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors((prev) => ({
//         ...prev,
//         [name]: "",
//       }));
//     }
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     setIsLoading(true);

//     // Simulate API call
//     try {
//       await new Promise((resolve) => setTimeout(resolve, 2000));

//       // Demo logic - accept any credentials for demo
//       if (formData.username && formData.password) {
//         setToast({
//           message: "Login successful! Redirecting to dashboard...",
//           type: "success",
//         });

//         // Simulate redirect after successful login
//         setTimeout(() => {
//           // In a real app, you would redirect to dashboard here
//           console.log("Redirecting to dashboard...");
//           navigate("/dashboard");
//         }, 1500);
//       } else {
//         throw new Error("Invalid credentials");
//       }
//     } catch (error) {
//       setToast({
//         message: "Invalid username or password. Please try again.",
//         type: "error",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="h-dvh flex items-center justify-center relative overflow-hidden bg-gray-50 p-4 sm:p-6 md:p-8">
//       {/* Animated Background */}
//       <AnimatedBackground />

//       {/* Toast Notifications */}
//       {toast && (
//         <Toast
//           message={toast.message}
//           type={toast.type}
//           onClose={() => setToast(null)}
//         />
//       )}

//       {/* Main Login Container */}
//       <section className="relative z-10 w-full max-w-md">
//         {/* Login Card */}
//         <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 transform transition-all duration-300 hover:shadow-3xl h-[90dvh] w-full">
//           {/* Logo Section */}
//           <div className="text-center mb-6 sm:mb-8">
//             <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4 transform transition-transform duration-300 hover:scale-110">
//               <MapPin className="w-8 h-8 text-white" />
//             </div>
//             <h1 className="text-2xl font-bold text-gray-800 mb-2">
//               FenceTrack
//             </h1>
//             <p className="text-gray-600">Sign in to your account</p>
//           </div>

//           {/* Login Form */}
//           <form className="space-y-4 sm:space-y-6">
//             {/* Username Field */}
//             <div className="space-y-2">
//               <label
//                 htmlFor="username"
//                 className="block text-sm font-semibold text-gray-700"
//               >
//                 Username or Email
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <User className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="username"
//                   name="username"
//                   type="text"
//                   value={formData.username}
//                   onChange={handleInputChange}
//                   className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 ${
//                     errors.username
//                       ? "border-red-300 bg-red-50"
//                       : "border-gray-200 hover:border-gray-300 focus:bg-white"
//                   }`}
//                   placeholder="Enter your username or email"
//                   autoComplete="username"
//                 />
//               </div>
//               {errors.username && (
//                 <p className="text-red-500 text-sm flex items-center">
//                   <AlertCircle className="w-4 h-4 mr-1" />
//                   {errors.username}
//                 </p>
//               )}
//             </div>

//             {/* Password Field */}
//             <div className="space-y-2">
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-semibold text-gray-700"
//               >
//                 Password
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Lock className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   value={formData.password}
//                   onChange={handleInputChange}
//                   className={`w-full pl-10 pr-12 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 ${
//                     errors.password
//                       ? "border-red-300 bg-red-50"
//                       : "border-gray-200 hover:border-gray-300 focus:bg-white"
//                   }`}
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
//                 >
//                   {showPassword ? (
//                     <EyeOff className="h-5 w-5" />
//                   ) : (
//                     <Eye className="h-5 w-5" />
//                   )}
//                 </button>
//               </div>
//               {errors.password && (
//                 <p className="text-red-500 text-sm flex items-center">
//                   <AlertCircle className="w-4 h-4 mr-1" />
//                   {errors.password}
//                 </p>
//               )}
//             </div>

//             {/* Remember Me Checkbox */}
//             <div className="flex items-center justify-between">
//               <label className="flex items-center cursor-pointer group">
//                 <input
//                   type="checkbox"
//                   name="rememberMe"
//                   checked={formData.rememberMe}
//                   onChange={handleInputChange}
//                   className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-colors duration-200"
//                 />
//                 <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
//                   Remember me
//                 </span>
//               </label>

//               {/* Forgot Password Link */}
//               <button
//                 type="button"
//                 className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 hover:underline"
//                 onClick={() =>
//                   setToast({
//                     message: "Password reset link sent to your email!",
//                     type: "success",
//                   })
//                 }
//               >
//                 Forgot Password?
//               </button>
//             </div>

//             {/* Login Button */}
//             <button
//               onClick={handleSubmit}
//               disabled={isLoading}
//               className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 transition-all duration-300 transform cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
//             >
//               {isLoading ? (
//                 <>
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                   <span>Signing in...</span>
//                 </>
//               ) : (
//                 <>
//                   <span>Sign In</span>
//                   <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </>
//               )}
//             </button>

//             {/* Sign Up Link */}
//             <div className="text-center">
//               {/* <p className="text-gray-600 mb-3">
//                 Don't have an account?
//               </p> */}
//               <button
//                 onClick={() =>
//                   setToast({
//                     message: "Sign up feature coming soon!",
//                     type: "success",
//                   })
//                 }
//                 className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-bold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-102 cursor-pointer flex items-center justify-center space-x-2"
//               >
//                 <span>Create New Account</span>
//                 <ArrowRight className="w-5 h-5" />
//               </button>
//             </div>
//           </form>
//           {/* <div className="text-center">
//               <button 
//                 onClick={() => setToast({ message: 'Sign up feature coming soon!', type: 'success' })}
//                 className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-bold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-102 cursor-pointer flex items-center justify-center space-x-2"
//               >
//                 <span>Create New Account</span>
//                 <ArrowRight className="w-5 h-5" />
//               </button>
//             </div>
//           </div> */}

//           {/* Divider */}
//           {/* This divider is now visible on all screen sizes. */}
//           <div className="my-6 hidden sm:flex items-center">
//             <div className="flex-1 border-t border-gray-200"></div>
//             <span className="px-4 text-sm text-gray-500 bg-white">or</span>
//             <div className="flex-1 border-t border-gray-200"></div>
//           </div>

//           {/* Social Login Options */}
//           <div className="space-y-3">
//             {/* Reduced padding and font size for better mobile responsiveness */}
//             <button className="w-full flex items-center justify-center px-3 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 cursor-pointer">
//               <div className="w-5 h-5 mr-3">
//                 <FcGoogle size={22} />
//               </div>
//               <span className="text-sm text-gray-700 font-medium">
//                 Continue with Google
//               </span>
//             </button>

//             <button className="w-full flex items-center justify-center px-3 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 cursor-pointer">
//               <div className="w-5 h-5 mr-3">
//                 <FaFacebook size={20} color="#1877F2" />
//               </div>
//               <span className="text-sm text-gray-700 font-medium">
//                 Continue with Facebook
//               </span>
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Demo Credentials Helper */}
//       {/* <div className="fixed bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg max-w-xs z-20">
//         <p className="text-xs text-gray-600 mb-2">
//           <strong>Demo Credentials:</strong>
//         </p>
//         <p className="text-xs text-gray-500">
//           Username: demo@safetrack.com<br />
//           Password: demo123
//         </p>
//       </div> */}
//     </div>
//   );
// };

// export default LoginPage;

import React, { useState, useEffect } from "react";
import {
  MapPin,
  Eye,
  EyeOff,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  Check,
} from "lucide-react";
import AnimatedBackground from "../components/UI/AnimatedBackground";
import Toast from "../components/UI/ToastNotification";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

// Validation utilities
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUsername = (username) => {
  return username.length >= 3 && /^[a-zA-Z0-9_-]+$/.test(username);
};

const validatePassword = (password) => {
  return password.length >= 6 && password.length <= 50;
};

const isEmailOrUsername = (value) => {
  return validateEmail(value) || validateUsername(value);
};

// Main Login Component
const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const navigate = useNavigate();

  // Calculate password strength
  useEffect(() => {
    if (!formData.password) {
      setPasswordStrength(0);
      return;
    }

    let strength = 0;
    const password = formData.password;

    // Length check
    if (password.length >= 6) strength += 1;
    if (password.length >= 10) strength += 1;
    if (password.length >= 16) strength += 1;

    // Character variety
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;

    setPasswordStrength(Math.min(strength, 4));
  }, [formData.password]);

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = "Username or email is required";
    } else if (!isEmailOrUsername(formData.username.trim())) {
      if (validateEmail(formData.username.trim())) {
        newErrors.username = "Invalid email format";
      } else {
        newErrors.username =
          "Username must be 3+ characters (letters, numbers, _, -)";
      }
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(formData.password)) {
      if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      } else if (formData.password.length > 50) {
        newErrors.password = "Password must not exceed 50 characters";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (touched[name] && errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Handle field blur
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate individual field
    const newErrors = { ...errors };
    if (name === "username") {
      if (!formData.username.trim()) {
        newErrors.username = "Username or email is required";
      } else if (!isEmailOrUsername(formData.username.trim())) {
        newErrors.username =
          "Invalid username or email format";
      } else {
        delete newErrors.username;
      }
    } else if (name === "password") {
      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (!validatePassword(formData.password)) {
        newErrors.password = "Password must be 6-50 characters";
      } else {
        delete newErrors.password;
      }
    }
    setErrors(newErrors);
  };

  // Get password strength color and label
  const getPasswordStrengthInfo = () => {
    const strengths = [
      { color: "gray", label: "", width: "0%" },
      { color: "red", label: "Weak", width: "25%" },
      { color: "yellow", label: "Fair", width: "50%" },
      { color: "blue", label: "Good", width: "75%" },
      { color: "green", label: "Strong", width: "100%" },
    ];
    return strengths[passwordStrength];
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setToast({
        message: "Please fix the errors above",
        type: "error",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Validate credentials format
      if (formData.username && formData.password) {
        // Store in localStorage if remember me is checked
        if (formData.rememberMe) {
          localStorage.setItem("rememberedUsername", formData.username);
        } else {
          localStorage.removeItem("rememberedUsername");
        }

        setToast({
          message: "Login successful! Redirecting...",
          type: "success",
        });

        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      }
    } catch (error) {
      setToast({
        message: error.message || "Login failed. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Load remembered username on mount
  useEffect(() => {
    const rememberedUsername = localStorage.getItem("rememberedUsername");
    if (rememberedUsername) {
      setFormData((prev) => ({
        ...prev,
        username: rememberedUsername,
        rememberMe: true,
      }));
    }
  }, []);

  const passwordStrengthInfo = getPasswordStrengthInfo();
  const isFormValid =
    formData.username &&
    formData.password &&
    !errors.username &&
    !errors.password;

  return (
    <div className="h-dvh sm:h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 sm:p-6 md:p-8">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Main Login Container */}
      <section className="relative z-10 w-full max-w-md lg:max-w-lg">
        {/* Login Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-6 md:p-8 transform transition-all duration-300 hover:shadow-3xl">
          {/* Logo Section */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-3 sm:mb-4 transform transition-transform duration-300 hover:scale-110 shadow-lg">
              <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>
            <h1 className="text-2xl sm:text-1xl font-bold text-gray-800 mb-1 sm:mb-2">
              FenceTrack
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Real-time GPS Tracking Dashboard
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
            {/* Username Field */}
            <div className="space-y-2">
              <label
                htmlFor="username"
                className="block text-sm font-semibold text-gray-700"
              >
                Username or Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full pl-10 pr-4 py-2.5 sm:py-3 border-2 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 text-sm sm:text-base ${
                    touched.username && errors.username
                      ? "border-red-300 bg-red-50"
                      : "border-gray-200 hover:border-gray-300 focus:bg-white"
                  }`}
                  placeholder="Enter username or email"
                  autoComplete="username"
                />
                {touched.username && !errors.username && formData.username && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <Check className="h-5 w-5 text-green-500" />
                  </div>
                )}
              </div>
              {touched.username && errors.username && (
                <p className="text-red-500 text-xs sm:text-sm flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                  <span>{errors.username}</span>
                </p>
              )}
              {touched.username && !errors.username && formData.username && (
                <p className="text-green-600 text-xs sm:text-sm flex items-center">
                  <Check className="w-4 h-4 mr-1 flex-shrink-0" />
                  <span>Valid format</span>
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full pl-10 pr-12 py-2.5 sm:py-3 border-2 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 text-sm sm:text-base ${
                    touched.password && errors.password
                      ? "border-red-300 bg-red-50"
                      : "border-gray-200 hover:border-gray-300 focus:bg-white"
                  }`}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">
                      Password Strength:
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        passwordStrength === 1
                          ? "text-red-500"
                          : passwordStrength === 2
                          ? "text-yellow-500"
                          : passwordStrength === 3
                          ? "text-blue-500"
                          : "text-green-500"
                      }`}
                    >
                      {passwordStrengthInfo.label}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 rounded-full bg-${passwordStrengthInfo.color}-500`}
                      style={{
                        width: passwordStrengthInfo.width,
                        backgroundColor:
                          passwordStrengthInfo.color === "gray"
                            ? "#d1d5db"
                            : passwordStrengthInfo.color === "red"
                            ? "#ef4444"
                            : passwordStrengthInfo.color === "yellow"
                            ? "#eab308"
                            : passwordStrengthInfo.color === "blue"
                            ? "#3b82f6"
                            : "#10b981",
                      }}
                    />
                  </div>
                </div>
              )}

              {touched.password && errors.password && (
                <p className="text-red-500 text-xs sm:text-sm flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                  <span>{errors.password}</span>
                </p>
              )}
              {touched.password && !errors.password && formData.password && (
                <p className="text-green-600 text-xs sm:text-sm flex items-center">
                  <Check className="w-4 h-4 mr-1 flex-shrink-0" />
                  <span>Strong password</span>
                </p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-colors duration-200"
                />
                <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                  Remember me
                </span>
              </label>

              <button
                type="button"
                className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 hover:underline"
                onClick={() =>
                  setToast({
                    message: "Password reset link sent to your email!",
                    type: "success",
                  })
                }
              >
                Forgot Password?
              </button>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isLoading || !isFormValid}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-300 transition-all duration-300 transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 mt-6"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="my-4 sm:my-6 flex items-center">
              <div className="flex-1 border-t border-gray-200"></div>
              <span className="px-3 text-xs sm:text-sm text-gray-500">or</span>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            {/* Social Login Options */}
            <div className="space-y-3">
              <button
                type="button"
                className="w-full flex items-center justify-center px-3 py-2.5 sm:py-3 border-2 border-gray-200 rounded-lg sm:rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 cursor-pointer text-sm sm:text-base"
              >
                <FcGoogle size={20} className="mr-2 flex-shrink-0" />
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-center px-3 py-2.5 sm:py-3 border-2 border-gray-200 rounded-lg sm:rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 cursor-pointer text-sm sm:text-base"
              >
                <FaFacebook size={20} color="#1877F2" className="mr-2 flex-shrink-0" />
                <span>Continue with Facebook</span>
              </button>
            </div>

            {/* Sign Up Link */}
            <button
              type="button"
              onClick={() =>
                setToast({
                  message: "Sign up feature coming soon!",
                  type: "success",
                })
              }
              className="w-full border-2 border-blue-600 text-blue-600 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-102 cursor-pointer flex items-center justify-center space-x-2 mt-4"
            >
              <span>Create New Account</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Demo Info */}
        {/* <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-600">
          <p>Demo credentials: Use any username (email/3+ chars) and password (6+ chars)</p>
        </div> */}
      </section>
    </div>
  );
};

export default LoginPage;