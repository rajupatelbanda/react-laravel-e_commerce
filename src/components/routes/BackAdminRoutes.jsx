import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import AdminLogin from "../admin/auth/Login";
import AdminDashboard from "../admin/Dashboard";
import AdminRoute from "../admin/AdminRoute";
import CategoryCreate from "../admin/category/CategoryCreate";
import CategoryList from "../admin/category/CategoryList";
import CategoryEdit from "../admin/category/CategoryEdit";
import BrandCreate from "../admin/brand/BrandCreate";
import BrandEdit from "../admin/brand/BrandEdit";
import BrandList from "../admin/brand/BrandList";

import ProductCreate from "../admin/product/ProductCreate";
import ProductEdit from "../admin/product/ProductEdit";
import ProductList from "../admin/product/ProductList";

const BackAdminRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <AdminRoute>
              <CategoryList />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/categories/create"
          element={
            <AdminRoute>
              <CategoryCreate />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/categories/edit/:id"
          element={
            <AdminRoute>
              <CategoryEdit />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/brands"
          element={
            <AdminRoute>
              <BrandList />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/brands/create"
          element={
            <AdminRoute>
              <BrandCreate />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/brand/edit/:id"
          element={
            <AdminRoute>
              <BrandEdit />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <AdminRoute>
              <ProductList />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/products/create"
          element={
            <AdminRoute>
              <ProductCreate />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/products/edit/:id"
          element={
            <AdminRoute>
              <ProductEdit />
            </AdminRoute>
          }
        />
      </Routes>
    </>
  );
};

export default BackAdminRoutes;
