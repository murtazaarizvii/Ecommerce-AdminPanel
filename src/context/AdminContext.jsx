import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AdminContext = createContext();

const AdminContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  const backendURL = "http://localhost:4000"; // 👈 your backend base URL

  // Fetch Products
  const fetchProducts = async () => {
    const res = await axios.get(`${backendURL}/allproducts`);
    setProducts(res.data);
  };

  // Fetch Users
  const fetchUsers = async () => {
    const res = await axios.get(`${backendURL}/users`);
    setUsers(res.data);
  };

  // Fetch Orders
  const fetchOrders = async () => {
    const res = await axios.get(`${backendURL}/orders`);
    setOrders(res.data);
  };

  useEffect(() => {
    fetchProducts();
    fetchUsers();
    fetchOrders();
  }, []);

  return (
    <AdminContext.Provider value={{ products, users, orders, fetchProducts, fetchOrders }}>

      {children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
