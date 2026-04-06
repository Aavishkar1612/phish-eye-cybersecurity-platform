import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "../pages/Dashboard";
import AnalyzerPage from "../pages/AnalyzerPage";
import SimulationPage from "../pages/SimulationPage";
import TrainingPage from "../pages/TrainingPage";
import Profile from "../pages/Profile";

// UI
import Navbar from "../components/UI/Navbar";

const AppRoutes = () => {
  return (
    <Router>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analyzer" element={<AnalyzerPage />} />
          <Route path="/simulation" element={<SimulationPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
};

export default AppRoutes;