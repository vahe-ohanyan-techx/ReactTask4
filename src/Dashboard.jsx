import React from "react";
import { useParams, Navigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
const Dashboard = () => {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.id !== id) {
    return <Navigate to="/" replace />;
  }

  return (
    <React.Fragment>
      {/* <Header/> */}
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="bg-white rounded-xl shadow-md p-6 max-w-md mx-auto">
          <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>

          <p className="text-gray-700">
            <span className="font-medium">Name:</span> {user.name}
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Email:</span> {user.email}
          </p>
          <p className="text-gray-500 text-sm mt-4">User ID: {user.id}</p>
          <NavLink to="/write">Write Article</NavLink>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
