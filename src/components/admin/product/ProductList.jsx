import React, { useState, useEffect } from "react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import Sidebar from "../../admin/common/Sidebar";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("admin_token");

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:8000/api/v1/admin/products",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setProducts(response.data.data ?? response.data);
    } catch (error) {
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/v1/admin/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Product Deleted Successfully");
      fetchProducts();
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
            <div className="d-flex justify-content-between mb-3">
              <h4 className="fw-bold">Products</h4>
              <Link to="/admin/products/create" className="btn btn-info">
                Create
              </Link>
            </div>

            <div className="card shadow-sm">
              <div className="card-body">
                {loading ? (
                  <div className="text-center p-5">
                    <div className="spinner-border text-primary"></div>
                  </div>
                ) : (
                  <table className="table table-bordered align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Brand</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {products.length > 0 ? (
                        products.map((item) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.category?.name}</td>
                            <td>{item.brand?.name}</td>
                            <td>₹{item.price}</td>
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
                              <Link to={`/admin/products/edit/${item.id}`}>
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
                          <td colSpan="7" className="text-center">
                            No Products Found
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

export default ProductList;
