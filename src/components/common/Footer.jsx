import React from "react";
import { Link } from "react-router-dom";
import { FaTruck, FaMoneyBillWave, FaLock } from "react-icons/fa";
import logo from "../user/images/logo.png";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="bg-footer text-white pt-5">
      <div className="container">
        {/* Top Section */}
        <div className="row">
          {/* Logo + Description */}
          <div className="col-md-3 mb-4">
            <img src={logo} alt="logo" width="150" className="mb-3" />
            <p className="small">
              Lorem ipsum dolor sit amet consectetur adipisicing elit
            </p>
          </div>

          {/* Categories */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/kids" className="footer-link">
                  Kids
                </Link>
              </li>
              <li>
                <Link to="/women" className="footer-link">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/mens" className="footer-link">
                  Mens
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/login" className="footer-link">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="footer-link">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Get in Touch</h5>
            <p className="mb-2">+91-95XXXXXXX</p>
            <p>info@example.com</p>
          </div>
        </div>

        <hr className="border-light my-4" />

        {/* Feature Icons Section */}
        <div className="row text-center py-4">
          <div className="col-md-4 mb-3">
            <FaTruck size={22} className="me-2" />
            Free Delivery
          </div>
          <div className="col-md-4 mb-3">
            <FaMoneyBillWave size={22} className="me-2" />
            Money Back Guarantee
          </div>
          <div className="col-md-4 mb-3">
            <FaLock size={22} className="me-2" />
            Secure Payment
          </div>
        </div>

        <hr className="border-light" />

        {/* Bottom */}
        <div className="text-center py-3 small">© 2024 All Right Reserved</div>
      </div>
    </footer>
  );
};

export default Footer;
