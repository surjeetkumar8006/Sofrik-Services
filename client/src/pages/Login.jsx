import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import config from "../../config.json";

const Login= () => {
  const URL = config.URL; // Backend URL from config
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${URL}/auth/login`, {
        email,
        password,
      });

      const successMsg = response.data.msg;
      if (successMsg) toast.success(successMsg);

      // Save user data and token in localStorage
      localStorage.setItem("data", JSON.stringify(response.data.foundUser));
      localStorage.setItem("token", response.data.token);

      // Clear form
      setEmail("");
      setPassword("");

      // Redirect to dashboard after 1 second
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      const errorMessage =
        error.response?.data?.msg || "Please check your details";
      setErrors(errorMessage);
    }
  };

  return (
    <>
      <div className="flex justify-center items-center h-screen bg-stone-400 relative">
        <div className="w-3/4 sm:w-96 bg-stone-300 p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-semibold mb-4">Login</h1>
          <form className="flex flex-col items-center space-y-4" onSubmit={handleLogin}>
            {errors && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-4">
                {errors}
              </div>
            )}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-2 border rounded w-80"
              required
            />

            <div className="relative w-80">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-2 border rounded w-full mt-2"
                required
              />
              {showPassword ? (
                <FaEyeSlash
                  className="absolute right-3 top-2.5 cursor-pointer"
                  onClick={togglePasswordVisibility}
                />
              ) : (
                <FaEye
                  className="absolute right-3 top-2.5 cursor-pointer"
                  onClick={togglePasswordVisibility}
                />
              )}
            </div>

            <div className="flex justify-between w-80 text-xs text-stone-800">
              <Link to="/signup">Don't have an account?</Link>
              <Link to="/forgetpassword" className="text-blue-500">
                Forgot Password
              </Link>
            </div>

            <button
              type="submit"
              className="p-2 bg-green-500 text-white rounded hover:bg-green-600 w-32 mt-2"
            >
              Login
            </button>
          </form>
        </div>

        {/* Sample seeded user credentials */}
        <div className="absolute bottom-4 right-4 bg-white p-4 border rounded shadow-md">
          <h2 className="text-lg font-semibold">Sample Credentials</h2>
          <p>Email: test@example.com</p>
          <p>Password: Test@123</p>
        </div>
      </div>

      <ToastContainer />
    </>
  );
};

export default Login;
