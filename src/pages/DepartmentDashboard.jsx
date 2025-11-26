// src/pages/DepartmentDashboard.jsx
import React, { useState } from "react";

export default function DepartmentDashboard({
  complaints,
  departmentName,
  updateComplaintStatus,
}) {
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // complaints belonging to this department and not completed
 const departmentComplaints = complaints;


  const handleChooseComplaint = (id) => {
    console.log("Clicked Completed with image for", id);
    setSelectedComplaintId(id);
    setFile(null);
    setPreviewUrl("");
  };

  const handleFileChange = (e) => {
    const chosen = e.target.files[0];
    if (chosen) {
      setFile(chosen);
      const url = URL.createObjectURL(chosen);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedComplaintId) {
      alert("No complaint selected.");
      return;
    }
    if (!file) {
      alert("Please upload an image.");
      return;
    }

    // 🔑 This calls the function in App.jsx and updates global state
    updateComplaintStatus(selectedComplaintId, "Completed", previewUrl);

    alert(`Complaint ${selectedComplaintId} marked as completed ✅`);

    setSelectedComplaintId(null);
    setFile(null);
    setPreviewUrl("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">
         Department Dashboard
      </h1>

      {/* List of complaints for this department */}
      <div className="grid gap-4 md:grid-cols-2">
        {departmentComplaints.length === 0 && (
          <p className="text-center text-gray-600 col-span-full">
            No pending complaints for this department.
          </p>
        )}

        {departmentComplaints.map((c) => (
          <div key={c.id} className="bg-white rounded-xl shadow p-4">
            <h2 className="font-semibold text-lg">Complaint #{c.id}</h2>
            <p className="text-sm text-gray-700 mt-1">
              <span className="font-medium">Category:</span> {c.category}
            </p>
            <p className="text-sm text-gray-700 mt-1">
              <span className="font-medium">Description:</span> {c.description}
            </p>
            <p className="text-xs mt-2 text-gray-500">
              Status:{" "}
              <span className="font-semibold text-yellow-600">{c.status}</span>
            </p>

            <button
              onClick={() => handleChooseComplaint(c.id)}
              className="mt-3 text-sm bg-blue-600 text-white py-2 rounded w-full"
            >
              Completed with image
            </button>
          </div>
        ))}
      </div>

      {/* Upload section only when a complaint is selected */}
      {selectedComplaintId && (
        <div className="mt-6 max-w-md mx-auto bg-white rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold mb-2 text-center">
            Upload completion image for Complaint #{selectedComplaintId}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full border rounded p-2"
            />

            {previewUrl && (
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-1">Preview:</p>
                <img
                  src={previewUrl}
                  alt="Completion proof"
                  className="w-full max-h-64 object-contain rounded border"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded"
            >
              Confirm & Mark Completed
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
