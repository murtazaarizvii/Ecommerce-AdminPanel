import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../context/AdminContext";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/Analytics.css";

const Analytics = () => {
  const { orders, fetchOrders } = useContext(AdminContext);
  const [chartData, setChartData] = useState([]);

  // Fetch orders when Analytics mounts
  useEffect(() => {
    fetchOrders();
  }, []);

  // Prepare chart data when orders change
  useEffect(() => {
    if (orders && orders.length > 0) {
      const formatted = orders.map((o, i) => ({
        name: `Order ${i + 1}`,
        total: o.totalAmount,
      }));
      setChartData(formatted);
    }
  }, [orders]);

  return (
    <div className="analytics-page">
      <h2>Sales Analytics</h2>

      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="total" stroke="#8884d8" strokeWidth={2} />
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <p style={{ textAlign: "center", marginTop: "20px" }}>No orders yet to display 📊</p>
      )}
    </div>
  );
};

export default Analytics;
