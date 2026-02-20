import React, { useEffect, useState } from "react";
import NavBar from "../../common/NavBar";
import Footer from "../../common/Footer";
import Sidebar from "../../admin/common/Sidebar";
import { useForm } from "react-hook-form";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("admin_token");

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const { register, handleSubmit, setValue } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await axios.get(
          `http://localhost:8000/api/v1/admin/products/${id}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );

        const catRes = await axios.get(
          "http://localhost:8000/api/v1/admin/categories",
          { headers: { Authorization: `Bearer ${token}` } },
        );

        const brandRes = await axios.get(
          "http://localhost:8000/api/v1/admin/brands",
          { headers: { Authorization: `Bearer ${token}` } },
        );

        const product = productRes.data.data ?? productRes.data;

        setCategories(catRes.data.data ?? catRes.data);
        setBrands(brandRes.data.data ?? brandRes.data);

        // Prefill
        Object.keys(product).forEach((key) => {
          setValue(key, product[key]);
        });
      } catch (error) {
        toast.error("Failed to load product");
      }
    };

    fetchData();
  }, []);

  const onSubmit = async (data) => {
    try {
      await axios.put(
        `http://localhost:8000/api/v1/admin/products/${id}`,
        data,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      toast.success("Product Updated Successfully");

      setTimeout(() => {
        navigate("/admin/products");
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
          <div className="col-md-3">
            <Sidebar />
          </div>

          <div className="col-md-9">
            <div className="d-flex justify-content-between mb-3">
              <h4 className="fw-bold">Products / Edit</h4>
              <Link to="/admin/products" className="btn btn-info">
                Back
              </Link>
            </div>

            <div className="card shadow-sm">
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-3">
                    <label>Title</label>
                    <input className="form-control" {...register("name")} />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label>Category</label>
                      <select
                        className="form-control"
                        {...register("category_id")}
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Brand</label>
                      <select
                        className="form-control"
                        {...register("brand_id")}
                      >
                        {brands.map((brand) => (
                          <option key={brand.id} value={brand.id}>
                            {brand.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label>Price</label>
                    <input
                      type="number"
                      className="form-control"
                      {...register("price")}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Update Product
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

export default ProductEdit;
