import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./Component/Navbar";
import AdminLayout from "./pages/Dashboard/Admin";
import Dashbooard from "./pages/Dashboard/Dashbooard";
import CreateReport from "./pages/Dashboard/CreateReport";
import AllReports from "./pages/Dashboard/AllReports";

function App() {
  const location = useLocation();

  return (
    <>
      {/* Hide Navbar on admin routes */}
      {!location.pathname.includes("admin") && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashbooard />} />
          <Route path="/admin/create" element={<CreateReport />} />
          <Route path="/admin/all" element={<AllReports />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
