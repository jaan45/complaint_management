// src/pages/OldComplaint.jsx
import React, { useState } from "react";

export default function OldComplaint({ complaints }) {
  // safe fallback if complaints is undefined
  const safeComplaints = Array.isArray(complaints) ? complaints : [];

  // selected complaint id (default: first one, if exists)
  const [selectedId, setSelectedId] = useState(
    safeComplaints.length > 0 ? safeComplaints[0].id : null
  );

  const selectedComplaint =
    safeComplaints.find((c) => c.id === selectedId) || null;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden">
        {/* LEFT SIDEBAR: list of all complaints */}
        <div className="md:w-1/3 border-b md:border-b-0 md:border-r bg-gray-50">
          <h2 className="text-lg font-semibold px-4 py-3 border-b">
            All Complaints
          </h2>

          {safeComplaints.length === 0 ? (
            <p className="p-4 text-gray-500 text-sm">
              No complaints submitted yet.
            </p>
          ) : (
            <div className="max-h-[70vh] overflow-y-auto">
              {safeComplaints.map((c) => {
                const isActive = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full text-left px-4 py-3 border-b flex flex-col gap-1 hover:bg-gray-100 ${
                      isActive ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
                    }`}
                  >
                    <span className="text-xs text-gray-500">
                      #{c.id} • {c.status || "Unknown"}
                    </span>
                    <span className="text-sm font-semibold line-clamp-2">
                      {c.description || "No description"}
                    </span>
                    <span className="text-xs text-gray-600">
                      Category: {c.category || "General"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT PANEL: selected complaint details + department image */}
        <div className="md:w-2/3 p-4 flex flex-col">
          {selectedComplaint ? (
            <>
              <h2 className="text-xl font-semibold mb-2">
                Complaint #{selectedComplaint.id}
              </h2>

              <p className="text-sm text-gray-700 mb-1">
                <span className="font-medium">Category:</span>{" "}
                {selectedComplaint.category || "General"}
              </p>

              <p className="text-sm text-gray-700 mb-1">
                <span className="font-medium">Status:</span>{" "}
                <span
                  className={
                    selectedComplaint.status === "Completed"
                      ? "text-green-600 font-semibold"
                      : "text-yellow-600 font-semibold"
                  }
                >
                  {selectedComplaint.status || "Unknown"}
                </span>
              </p>

              <p className="text-sm text-gray-700 mb-4">
                <span className="font-medium">Description:</span>{" "}
                {selectedComplaint.description || "No description provided"}
              </p>

              <div className="mt-2 flex-1 flex flex-col">
                <h3 className="text-md font-semibold mb-2">
                  Department Uploaded Image
                </h3>

                {selectedComplaint.completionImage ? (
                  <div className="border rounded-lg p-2 flex-1 flex items-center justify-center bg-gray-50">
                    <img
                      src={selectedComplaint.completionImage}
                      alt={`Completion for ${selectedComplaint.id}`}
                      className="max-h-[60vh] w-full object-contain rounded"
                    />
                  </div>
                ) : (
                  <div className="border rounded-lg p-6 flex-1 flex items-center justify-center bg-gray-50 text-gray-500 text-sm text-center">
                    No completion image uploaded yet by the department.
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
              Select a complaint from the left to view its details and image.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
