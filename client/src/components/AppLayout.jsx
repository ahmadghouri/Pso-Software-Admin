import React from "react";
import { Auth } from "../context/AuthContext";
import Navbar from "./Navbar";
import { Navigate, Outlet } from "react-router-dom";

const AppLayout = () => {
  const { user } = Auth();
  return (
    <>
      <h1 className="text-center font-bold text-2xl lg:hidden">
        Screen too small
      </h1>
      <div className="lg:flex lg:max-w-full hidden">
        {user?._id && <Navbar />}
        {user?._id ? <Outlet /> : <Navigate to="/login" />}
      </div>
    </>
  );
};

export default AppLayout;
