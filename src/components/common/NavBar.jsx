import React from "react";
import { Link } from "react-router-dom";
import logo from "../user/images/logo.png";
import { FaUser, FaShoppingBag } from "react-icons/fa";
import "./navbar.css";

const NavBar = () => {
  return (
    <>
      {/* Top Black Strip */}
      <div className="bg-dark text-center py-2">
        <span className="text-white small">Your fashion partner</span>
      </div>

      {/* Main Navbar */}
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light py-3">
          {/* Logo */}
          <Link to="/" className="navbar-brand fw-bold">
            <img src={logo} alt="logo" width="150" />
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu Items */}
          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarContent"
          >
            {/* Center Menu */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold">
              <li className="nav-item">
                <Link className="nav-link" to="/chicken-rice">
                  Chicken Rice
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/kids">
                  Kids
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/mens">
                  Mens
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/mobiles">
                  Mobiles
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/women">
                  Women
                </Link>
              </li>
            </ul>

            {/* Right Icons */}
            <div className="d-flex align-items-center gap-3">
              <Link to="/login" className="text-dark fs-5">
                <FaUser />
              </Link>

              <Link to="/cart" className="position-relative text-dark fs-5">
                <FaShoppingBag />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
                  0
                </span>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default NavBar;
