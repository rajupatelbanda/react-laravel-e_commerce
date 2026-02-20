import React, { useState, useEffect } from "react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import Sidebar from "../../admin/common/Sidebar";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const BrandList = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("admin_token");

  // Fetch Brands
  const fetchBrand = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/v1/admin/brands",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setBrands(response.data.data ?? response.data);
    } catch (error) {
      toast.error("Failed to fetch brands");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrand();
  }, []);

  // Delete Brand
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8000/api/v1/admin/brands/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Brand Deleted Successfully");
      fetchBrand();
    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  return (
    <>
      <NavBar />

      <div className="container mt-4">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>

          <div className="col-md-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold">Brands</h4>
              <Link to="/admin/brands/create" className="btn btn-info">
                Create
              </Link>
            </div>

            <div className="card shadow-sm">
              <div className="card-body">
                {loading ? (
                  <p className="text-center">Loading...</p>
                ) : (
                  <table className="table table-bordered align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {brands.length > 0 ? (
                        brands.map((item) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>
                              {item.status == 1 ? (
                                <span className="badge bg-success">Active</span>
                              ) : (
                                <span className="badge bg-warning">
                                  Inactive
                                </span>
                              )}
                            </td>
                            <td>
                              <Link to={`/admin/brands/edit/${item.id}`}>
                                <FaEdit className="text-primary me-3 cursor-pointer" />
                              </Link>

                              <FaTrash
                                className="text-danger cursor-pointer"
                                onClick={() => handleDelete(item.id)}
                              />
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center">
                            No Brands Found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BrandList;
