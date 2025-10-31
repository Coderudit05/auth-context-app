import React from "react";
import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom"; // yahan "react-router-dom" use karo
import { Link } from "react-router-dom";

// Initial state for login form
const initialState = {
  email: "",
  password: "",
};

// Reducer function for login form
const reducer = (state, action) => {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialState;
    default:
      return state;
  }
};

const Login = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // local storage se data uthao and then compare karo

    const savedUserData = JSON.parse(localStorage.getItem("authUser"));

    // Email and Password mathch karo

    if (
      savedUserData &&
      savedUserData.email === state.email &&
      savedUserData.password === state.password
    ) {
      // Login successful

      // Redirect to dashboard
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
      return;
    }

    console.log(state); // Abhi ke liye sirf console me data print karenge
    dispatch({ type: "RESET" }); // Form reset
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-500 p-8 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Login
        </h2>
        {/* Email Field */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded"
            value={state.email}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "email",
                value: e.target.value,
              })
            }
            placeholder="Enter your email"
            required
          />
        </div>
        {/* Password Field */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            className="w-full px-3 py-2 border rounded"
            value={state.password}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "password",
                value: e.target.value,
              })
            }
            placeholder="Enter your password"
            required
          />
        </div>
        {/* Error Message */}
        {error && <div className="mb-4 text-red-600 text-center">{error}</div>}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="mt-4 text-center text-gray-600">
          Don't have an account?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Signup here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
