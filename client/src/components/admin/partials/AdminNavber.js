import React, { Fragment } from "react";
import { useNavigate } from "react-router-dom";

const AdminNavber = (props) => {
  const navigate = useNavigate();

  return (
    <Fragment>
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/")}
                className="text-gray-600 hover:text-gray-800"
              >
                Back to Shop
              </button>
            </div>
          </div>
        </div>
      </nav>
    </Fragment>
  );
};

export default AdminNavber;
