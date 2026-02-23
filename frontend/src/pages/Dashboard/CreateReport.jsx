import { useState } from "react";

function CreateReport() {
  const [form, setForm] = useState({
    disasterType: "",
    location: "",
    description: "",
    title: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Report submitted successfully!");
    setForm({ disasterType: "", location: "", description: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-6 rounded-lg shadow w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Create Disaster Report
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            placeholder="Disaster Title"
            value={form.title}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />

          <input
            name="disasterType"
            placeholder="Disaster Type (e.g Flood)"
            value={form.disasterType}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />

          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          ></textarea>

          <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded">
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateReport;
