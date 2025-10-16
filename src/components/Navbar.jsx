import React from "react";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h3>Funkees Admin Dashboard</h3>
      <div className="nav-user">
        <img src="https://tse2.mm.bing.net/th/id/OIP.NqY3rNMnx2NXYo3KJfg43gHaHa?pid=Api&P=0&h=220" alt="Admin" />
        <span>Admin</span>
      </div>
    </div>
  );
};

export default Navbar;
