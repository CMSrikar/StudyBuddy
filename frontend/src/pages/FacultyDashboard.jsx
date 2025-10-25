import React, { useState } from "react";

const FacultyDashboard = () => {
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("previous");

  const handleUpload = () => {
    alert(`Uploaded ${file?.name || "no file"} under ${category}`);
  };

  return (
    <div className="dashboard">
      <h2>Faculty Dashboard</h2>
      <p>Upload PDFs or Resource Links for students</p>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="previous">Previous Papers</option>
        <option value="important">Important Questions</option>
      </select>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default FacultyDashboard;
