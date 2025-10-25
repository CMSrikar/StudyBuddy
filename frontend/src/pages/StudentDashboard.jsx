import React from "react";
import { Link } from "react-router-dom";

const StudentDashboard = () => {
  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>
      <div className="dashboard-links">
        <Link to="/result">Result</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/resources">Resource Links</Link>
        <Link to="/previous-papers">Previous Papers</Link>
        <Link to="/important-questions">Important Questions</Link>
        <Link to="/resume">Resume Preparation</Link>
      </div>
    </div>
  );
};

export default StudentDashboard;
