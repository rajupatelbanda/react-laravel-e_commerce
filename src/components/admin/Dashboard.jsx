import React from "react";
import { FaUsers, FaBox, FaShoppingCart, FaMoneyBill } from "react-icons/fa";
import NavBar from "../common/NavBar";
import Footer from "../common/Footer";
import Sidebar from "../admin/common/Sidebar";

const Dashboard = () => {
  return (
    <>
      <NavBar />

      <div className="container mt-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-md-9">
            <h4 className="mb-4 fw-bold">Dashboard</h4>

            <div className="row">
              <div className="col-md-6 col-lg-3 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Total Users</h6>
                      <h4>1,245</h4>
                    </div>
                    <FaUsers size={28} className="text-primary" />
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Total Products</h6>
                      <h4>320</h4>
                    </div>
                    <FaBox size={28} className="text-success" />
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Total Orders</h6>
                      <h4>865</h4>
                    </div>
                    <FaShoppingCart size={28} className="text-warning" />
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-3 mb-4">
                <div className="card shadow-sm">
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Total Revenue</h6>
                      <h4>₹1,25,000</h4>
                    </div>
                    <FaMoneyBill size={28} className="text-danger" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Dashboard;
