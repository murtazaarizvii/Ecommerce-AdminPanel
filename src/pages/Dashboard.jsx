import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import StatCard from "../components/StatCard";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const { products, users, orders } = useContext(AdminContext);

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="stats-grid">
        <StatCard title="Total Products" value={products.length} />
        <StatCard title="Total Users" value={users.length} />
        <StatCard title="Total Orders" value={orders.length} />
      </div>
    </div>
  );
};

export default Dashboard;
