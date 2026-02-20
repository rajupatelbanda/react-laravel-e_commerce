import React, { useEffect } from "react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import Sidebar from "../../admin/common/Sidebar";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const CategoryEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("admin_token");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // 🔹 Fetch single category
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/api/v1/admin/categories/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = response.data.data ?? response.data;

        setValue("name", data.name);
        setValue("status", data.status);
      } catch (error) {
        toast.error("Failed to load category");
      }
    };

    fetchCategory();
  }, [id, token, setValue]);

  // 🔹 Update category
  const onSubmit = async (data) => {
    try {
      await axios.put(
        `http://localhost:8000/api/v1/admin/categories/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success("Category Updated Successfully");

      setTimeout(() => {
        navigate("/admin/categories");
      }, 1500);
    } catch (error) {
      toast.error("Update Failed");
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
            <h4 className="mb-4 fw-bold">Edit Category</h4>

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

                  <button type="submit" className="btn btn-primary">
                    Update Category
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

export default CategoryEdit;
