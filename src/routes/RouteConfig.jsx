import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router";
import { CircularProgress } from "@mui/material";
import PageLayout from "../layout/PageLayout";
import HomePage from "../page/HomePage";

const RouteConfig = () => {
  return (
    <Suspense fallback={<CircularProgress />}>
      <Routes>
        <Route path="/" element={<PageLayout />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default RouteConfig;
