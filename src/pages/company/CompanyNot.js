import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import CompanyNavbar from "../../components/company/CompanyNavbar"; // Import CompanyNavbar
import axios from "axios"; // Import axios for API calls

const CompanyNot = () => {
  const [interviews, setInterviews] = useState([]); // State to store fetched interviews
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle any errors
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    // Fetch interviews data from the API
    axios
      .get("http://localhost:8080/interview/getInterviews")
      .then((response) => {
        setInterviews(response.data); // Set the interviews data
        setLoading(false); // Set loading to false after data is fetched
      })
      .catch((error) => {
        console.error("Error fetching interviews:", error);
        setError("Error fetching interviews");
        setLoading(false);
      });
  }, []);

  const handleViewClick = (interviewId) => {
    // Navigate to the specific interview details page or another route
    navigate(`/interview/${interviewId}`); // Replace with the actual route you want to navigate to
  };

  if (loading) {
    return <div>Loading interviews...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div>
      <CompanyNavbar /> {/* Render the navbar */}
      <div className="container mx-auto mt-10 p-5">
        <h2 className="text-teal-700 text-3xl font-bold mb-5">Interviews</h2>
        {/* Render the fetched interviews */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {interviews.length > 0 ? (
            interviews.map((interview) => (
              <div
                key={interview.interviewId}
                className="bg-white shadow-md rounded-lg p-5 mb-5"
              >
                <h3 className="text-xl font-bold">
                  Interview No : {interview.interviewId}
                </h3>
                <p>
                  Date: {new Date(interview.interviewDate).toLocaleString()}
                </p>
                <p>Status: Pending</p>
                <p className="mt-2">{interview.description}</p>
                <button
                  // Navigate to specific interview details
                  className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 m-4"
                >
                  View
                </button>
                <button
                  // Navigate to specific interview details
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 m-4"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>No interviews available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyNot;
