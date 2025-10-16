import React from "react";
import "../styles/OrderRow.css";

const OrderRow = ({ order }) => {
  return (
    <tr>
      <td>{order._id}</td>
      <td>{order.userId}</td>
      <td>{order.totalAmount}</td>
      <td>{order.status}</td>
    </tr>
  );
};

export default OrderRow;
