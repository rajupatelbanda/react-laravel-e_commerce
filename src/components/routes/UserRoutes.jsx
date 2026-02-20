import React from "react";
import { Route, Routes } from "react-router-dom";
import UserLogin from "../user/auth/Login";
import UserRegistration from "../user/auth/Registration";

const UserRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="account/login" element={<UserLogin />} />
        <Route path="account/register" element={<UserRegistration />} />
      </Routes>
    </div>
  );
};

export default UserRoutes;
