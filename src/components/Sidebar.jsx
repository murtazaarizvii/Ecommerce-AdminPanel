import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaBox, FaUsers, FaChartLine, FaShoppingCart, FaChevronDown, FaPlusCircle, FaTrashAlt, FaEdit } from "react-icons/fa";
import "../styles/Sidebar.css";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleDropdown = () => setOpenDropdown(!openDropdown);

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="top-section">
        <h2 className="logo" onClick={toggleSidebar}>
          {isCollapsed ? "🛍️" : "AdminPanel"}
        </h2>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" className="menu-link">
            <FaHome className="icon" /> {!isCollapsed && "Dashboard"}
          </NavLink>
        </li>

        <li>
          <div className="dropdown-header" onClick={toggleDropdown}>
            <div className="menu-link">
              <FaBox className="icon" /> {!isCollapsed && "Products"}
            </div>
            {!isCollapsed && <FaChevronDown className={`arrow ${openDropdown ? "open" : ""}`} />}
          </div>
          <ul className={`dropdown-menu ${openDropdown ? "open" : ""}`}>
            <li>
              <NavLink to="/addproduct" className="menu-link">
                <FaPlusCircle className="icon" /> {!isCollapsed && "Add Product"}
              </NavLink>
            </li>
            <li>
              <NavLink to="/updateproduct" className="menu-link">
                <FaEdit className="icon" /> {!isCollapsed && "Update Product"}
              </NavLink>
            </li>
            <li>
              <NavLink to="/deleteproduct" className="menu-link">
                <FaTrashAlt className="icon" /> {!isCollapsed && "Delete Product"}
              </NavLink>
            </li>
          </ul>
        </li>

        <li>
          <NavLink to="/orders" className="menu-link">
            <FaShoppingCart className="icon" /> {!isCollapsed && "Orders"}
          </NavLink>
        </li>

        <li>
          <NavLink to="/users" className="menu-link">
            <FaUsers className="icon" /> {!isCollapsed && "Users"}
          </NavLink>
        </li>

        <li>
          <NavLink to="/analytics" className="menu-link">
            <FaChartLine className="icon" /> {!isCollapsed && "Analytics"}
          </NavLink>
        </li>
      </ul>

      <div className="toggle-btn" onClick={toggleSidebar}>
        {isCollapsed ? "➡️" : "⬅️"}
      </div>
    </div>
  );
};

export default Sidebar;
