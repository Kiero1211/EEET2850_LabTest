import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const PageLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default PageLayout;
