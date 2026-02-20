import React from "react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import Sidebar from "../../admin/common/Sidebar";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CategoryCreate = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("admin_token");

      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/admin/categories",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success(response.data.message || "Category Created Successfully");

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1500);
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Error creating category");
      } else {
        toast.error("Server Error");
      }
    }
  };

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
            <h4 className="mb-4 fw-bold">Create Category</h4>

            <div className="card shadow-sm">
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Category Name */}
                  <div className="mb-3">
                    <label className="form-label">Category Name</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("name", {
                        required: "Category name is required",
                      })}
                    />
                    {errors.name && (
                      <small className="text-danger">
                        {errors.name.message}
                      </small>
                    )}
                  </div>

                  {/* Status */}
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select className="form-control" {...register("status")}>
                      <option value="1">Active</option>
                      <option value="0">Inactive</option>
                    </select>
                  </div>

                  <button type="submit" className="btn btn-success">
                    Create
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default CategoryCreate;
