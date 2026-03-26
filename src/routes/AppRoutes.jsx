import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import PhishingPage from "../pages/PhishingPage";
import CaughtPage from "../pages/CaughtPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/phish/:id" element={<PhishingPage />} />
        <Route path="/caught" element={<CaughtPage />} />
      </Routes>
    </BrowserRouter>
  );
}