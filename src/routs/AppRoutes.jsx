import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard";
import UploadTargets from "../pages/UploadTargets";
import CreateCampaign from "../pages/CreateCampaign";
import Results from "../pages/Results";
import PhishingPage from "../pages/PhishingPage";
import EducationalPage from "../pages/EducationalPage";
import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/upload" element={<UploadTargets />} />
        <Route path="/create" element={<CreateCampaign />} />
        <Route path="/results/:id" element={<Results />} />

        {/* Public phishing routes */}
        <Route path="/phish/:id" element={<PhishingPage />} />
        <Route path="/education" element={<EducationalPage />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;