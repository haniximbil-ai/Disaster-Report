import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // For edit modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    disasterType: "",
    description: "",
  });

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/reports");
        if (!response.ok) throw new Error("Something went wrong");
        const data = await response.json();
        setReports(data.reports);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [reports]);

  const openEditModal = (report) => {
    setCurrentReport(report);
    setFormData({
      title: report.title,
      disasterType: report.disasterType,
      description: report.description,
    });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${currentReport._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      if (!response.ok) throw new Error("Failed to update report");

      // Update local state
      setReports((prev) =>
        prev.map((r) =>
          r._id === currentReport._id ? { ...r, ...formData } : r,
        ),
      );

      setIsModalOpen(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/reports/${id}`, {
        method: "DELETE",
      });
    } catch (error) {
      throw new Error("Something went wrong", error);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">All Reports</h1>
        <Link
          to="/admin/create"
          className="px-4 py-2 text-white rounded-lg bg-red-500 hover:bg-red-600 transition"
        >
          Add New Report
        </Link>
      </div>

      {/* Table */}
      {loading && <p className="text-gray-500">Loading reports...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="min-w-full text-left border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold">Title</th>
                <th className="px-6 py-3 text-sm font-semibold">
                  Disaster Type
                </th>
                <th className="px-6 py-3 text-sm font-semibold">Content</th>
                <th className="px-6 py-3 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr
                  key={report._id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">{report.title}</td>
                  <td className="px-6 py-4">{report.disasterType}</td>
                  <td className="px-6 py-4 line-clamp-1 overflow-hidden w-1/2">
                    {report.description}
                  </td>
                  <td className="px-6 py-4 space-y-2 gap-2">
                    <button
                      className="px-3 py-1 text-sm bg-blue-500 text-white rounded"
                      onClick={() => openEditModal(report)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1 text-sm bg-red-500 text-white rounded"
                      onClick={() => handleDelete(report._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>

          {/* Modal content */}
          <div className="relative bg-white rounded-lg p-6 w-96 z-10 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Edit Report</h2>

            <label className="block mb-2 text-sm font-medium">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 border rounded"
            />

            <label className="block mb-2 text-sm font-medium">
              Disaster Type
            </label>
            <input
              type="text"
              name="disasterType"
              value={formData.disasterType}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 border rounded"
            />

            <label className="block mb-2 text-sm font-medium">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full mb-3 px-3 py-2 border rounded"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllReports;
