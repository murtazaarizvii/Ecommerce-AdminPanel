import React, { useContext, useEffect } from "react";
import { AdminContext } from "../context/AdminContext";
import "../styles/Orders.css";

const Orders = () => {
  const { orders, fetchOrders } = useContext(AdminContext);

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-page">
      <h2>All Orders</h2>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders && orders.length > 0 ? (
            orders.map((o, index) => (
              <tr key={o._id}>
                <td>{index + 1}</td>
                <td>{o.userId || "Guest"}</td>
                <td>{o.fullName}</td>
                <td>{o.email}</td>
                <td>${o.totalAmount}</td>
                <td>{o.status}</td>
                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No orders found 😔
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
