import { useEffect, useState } from "react";

function Home() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      const response = await fetch("http://localhost:5000/api/reports");
      if (!response.ok) throw new Error("Something went wrong");
      const data = await response.json();
      setReports(data.reports);
    };
    fetchReports();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Disaster Reports</h1>

      <div className="grid gap-4 max-w-3xl mx-auto">
        {reports.map((report) => (
          <div
            key={report._id}
            className="bg-white p-5 rounded-lg shadow relative"
          >
            <h2 className="text-xl font-semibold text-blue-600">
              {report.disasterType}
            </h2>

            <p className="text-sm text-gray-500">📍 {report.location}</p>

            <p className="text-gray-700 mt-2">{report.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
