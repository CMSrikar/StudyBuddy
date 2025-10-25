import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <h2>Welcome to Study Buddy!</h2>
      <p>
        Your one-stop solution for accessing results, attendance, study resources, and more.  
        Faculty can upload materials while students explore resources and view their data easily.
      </p>
      <div className="home-buttons">
        <Link to="/login" className="btn">Sign In</Link>
        <Link to="/signup" className="btn">Sign Up</Link>
      </div>
    </div>
  );
};

export default Home;
