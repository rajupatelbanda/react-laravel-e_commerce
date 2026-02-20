import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";

const AdminLogin = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axiosInstance.post("/admin/login", data);

      if (response.data.token) {
        // Save token
        localStorage.setItem("admin_token", response.data.token);

        toast.success("Login Successful!");

        // Redirect
        navigate("/admin/dashboard");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Login Failed");
      } else {
        toast.error("Server Error");
      }
    }
  };

  return (
    <>
      <NavBar />
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="card p-4 shadow" style={{ width: "400px" }}>
          <h4 className="mb-4">Admin Login</h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <small className="text-danger">{errors.email.message}</small>
              )}
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <small className="text-danger">{errors.password.message}</small>
              )}
            </div>

            <button type="submit" className="btn btn-dark w-100">
              Login
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminLogin;
