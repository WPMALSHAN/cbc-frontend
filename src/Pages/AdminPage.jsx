import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { Route, Routes } from "react-router-dom";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="ml-64 flex-1 flex flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Stats */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Users" value="1,250" />
          <StatCard title="Orders" value="320" />
          <StatCard title="Revenue" value="$8,450" />
          <StatCard title="Products" value="78" />
        </div>

        {/* Page Content */}
        <div className="px-6 pb-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <Routes>
              <Route
                path="/"
                element={
                  <h1 className="text-2xl font-semibold text-primary-dark">
                    Welcome to the Admin Dashboard
                  </h1>
                }
              />
              <Route
                path="/users"
                element={
                  <h1 className="text-2xl font-semibold text-primary-dark">
                    Users Management
                  </h1>
                }
              />
              <Route
                path="/products"
                element={
                  <h1 className="text-2xl font-semibold text-primary-dark">
                    Products Management
                  </h1>
                }
              />
              <Route
                path="/orders"
                element={
                  <h1 className="text-2xl font-semibold text-primary-dark">
                    Orders Management
                  </h1>
                }
              />
            </Routes>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;