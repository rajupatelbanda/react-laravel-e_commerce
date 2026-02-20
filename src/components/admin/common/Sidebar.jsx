import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  return (
    <div className="card shadow sidebar">
      <div className="card-body p-4">
        <ul className="list-unstyled sidebar-menu">
          <li>
            <Link to="/admin/dashboard">Dashboard</Link>
          </li>

          <li>
            <Link to="/admin/categories">Categories</Link>
          </li>

          <li>
            <Link to="/admin/brands">Brands</Link>
          </li>

          <li>
            <Link to="/admin/products">Products</Link>
          </li>

          <li>
            <Link to="/admin/orders">Orders</Link>
          </li>

          <li>
            <Link to="/admin/users">Users</Link>
          </li>

          <li>
            <Link to="/admin/shipping">Shipping</Link>
          </li>

          <li className="mt-3">
            <button onClick={handleLogout} className="btn btn-danger w-100">
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
