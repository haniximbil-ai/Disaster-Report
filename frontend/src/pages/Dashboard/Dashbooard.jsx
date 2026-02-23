import { useEffect, useState } from "react";

const Dashbooard = () => {
  const [stats, setstats] = useState([]);
  useEffect(() => {
    const fetchStats = async () => {
      const res = await fetch("http://localhost:5000/api/reports/stats");

      if (!res.ok) {
        throw new Error("Something went wrong");
      }

      const data = await res.json();

      setstats(data);
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center gap-2">
        <div className="w-1/4 bg-blue-600 p-4 rounded-lg">
          <p>Total Disasters Registered</p>
          <p className="text-4xl font-semibold">{stats.totalDisasters}</p>
        </div>
        <div className="w-1/4 bg-blue-600 p-4 rounded-lg">
          <p>Total Disasters Responded</p>
          <p className="text-4xl font-semibold">
            {stats.totalDisastersResponded}
          </p>
        </div>
        <div className="w-1/4 bg-blue-600 p-4 rounded-lg">
          <p>Total Disasters Pending</p>
          <p className="text-4xl font-semibold">{stats.totalPending}</p>
        </div>{" "}
        <div className="w-1/4 bg-blue-600 p-4 rounded-lg">
          <p>Total Cities</p>
          <p className="text-4xl font-semibold">{stats.totalCities}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashbooard;
