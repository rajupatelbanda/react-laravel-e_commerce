import React, { useEffect, useState } from "react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import Sidebar from "../../admin/common/Sidebar";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const ProductCreate = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("admin_token");

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Fetch Categories & Brands
  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await axios.get(
          "http://localhost:8000/api/v1/admin/categories",
          { headers: { Authorization: `Bearer ${token}` } },
        );

        const brandRes = await axios.get(
          "http://localhost:8000/api/v1/admin/brands",
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setCategories(catRes.data.data ?? catRes.data);
        setBrands(brandRes.data.data ?? brandRes.data);
      } catch (error) {
        toast.error("Failed to load categories or brands");
      }
    };

    fetchData();
  }, []);

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:8000/api/v1/admin/products", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Product Created Successfully");

      setTimeout(() => {
        navigate("/admin/products");
      }, 1500);
    } catch (error) {
      toast.error("Product Creation Failed");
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
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="fw-bold">Products / Create</h4>
              <Link to="/admin/products" className="btn btn-info">
                Back
              </Link>
            </div>

            <div className="card shadow-sm">
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Title */}
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("name", { required: true })}
                    />
                  </div>

                  {/* Category & Brand */}
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Category</label>
                      <select
                        className="form-control"
                        {...register("category_id", { required: true })}
                      >
                        <option value="">Select a Category</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Brand</label>
                      <select
                        className="form-control"
                        {...register("brand_id")}
                      >
                        <option value="">Select a Brand</option>
                        {brands.map((brand) => (
                          <option key={brand.id} value={brand.id}>
                            {brand.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Short Description */}
                  <div className="mb-3">
                    <label className="form-label">Short Description</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      {...register("short_description")}
                    ></textarea>
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      {...register("description")}
                    ></textarea>
                  </div>

                  <hr />
                  <h5>Pricing</h5>

                  {/* Pricing */}
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>Price</label>
                      <input
                        type="number"
                        className="form-control"
                        {...register("price")}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Compare Price</label>
                      <input
                        type="number"
                        className="form-control"
                        {...register("comparative_price")}
                      />
                    </div>
                  </div>

                  {/* SKU & Barcode */}
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>SKU</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("sku")}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Barcode</label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("barcode")}
                      />
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mb-3">
                    <label>Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      {...register("quantity")}
                    />
                  </div>

                  {/* Sizes */}
                  <div className="mb-3">
                    <label>Sizes (comma separated)</label>
                    <input
                      type="text"
                      className="form-control"
                      {...register("sizes")}
                    />
                  </div>

                  {/* Status & Featured */}
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>Status</label>
                      <select className="form-control" {...register("status")}>
                        <option value="1">Active</option>
                        <option value="0">Inactive</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Featured</label>
                      <select
                        className="form-control"
                        {...register("featured")}
                      >
                        <option value="0">No</option>
                        <option value="1">Yes</option>
                      </select>
                    </div>
                  </div>

                  {/* Images */}
                  <div className="mb-3">
                    <label>Images</label>
                    <input
                      type="file"
                      multiple
                      className="form-control"
                      {...register("images")}
                    />
                  </div>

                  <button type="submit" className="btn btn-success">
                    Create Product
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

export default ProductCreate;
