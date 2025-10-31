import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const userData = JSON.parse(localStorage.getItem("authUser"));

  const navigate = useNavigate();

  const handleLogout = ()=>{

    localStorage.removeItem("authUser");
    navigate("/login"); // redirect to login page after logout also ham chahe use toh signup page pa bhej sakte hai
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-800">
      <div className="bg-white p-8 rounded shadow-md w-96 text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Welcome, {userData?.name || "User"}!
        </h2>
        
        {" "}
        <p className="mb-6 text-gray-600">
          You are logged in. This is your dashboard.
        </p>
        {/* Logout button (future functionality) */}
        <button
        onClick={handleLogout}
         className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

// --- Explanation ---
// Dashboard component ek simple welcome screen hai jo user ko login ke baad dikhai degi.
// Yahan ek Logout button bhi diya gaya hai (future functionality ke liye).
// UI ko Tailwind CSS se style kiya gaya hai, center me show hota hai.
