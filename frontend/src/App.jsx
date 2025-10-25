import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import Result from "./pages/Result";
import Attendance from "./pages/Attendance";
import ResourceLinks from "./pages/ResourceLinks";
import PreviousPapers from "./pages/PreviousPapers";
import ResumePreparation from "./pages/ResumePreparation";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Student Portal */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/result" element={<Result />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/resources" element={<ResourceLinks />} />
        <Route path="/previous-papers" element={<PreviousPapers />} />
        {/* <Route path="/important-questions" element={<ImportantQuestions />} /> */}
        <Route path="/resume" element={<ResumePreparation />} />

        {/* Faculty Portal */}
        <Route
          path="/faculty/dashboard"
          element={
            <ProtectedRoute role="faculty">
              <FacultyDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
