import { Outlet, NavLink } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-57.5 bg-blue-600 text-white p-5 sticky top-0 h-screen">
        <h2 className="font-bold text-xl">Disaster Management System</h2>

        <nav className="flex flex-col gap-4 mt-8">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              isActive ? "text-yellow-400" : "text-white"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/all"
            className={({ isActive }) =>
              isActive ? "text-yellow-400" : "text-white"
            }
          >
            All Reports
          </NavLink>

          <NavLink
            to="/admin/create"
            className={({ isActive }) =>
              isActive ? "text-yellow-400" : "text-white"
            }
          >
            Create Report
          </NavLink>

          {/* <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              isActive ? "text-yellow-400" : "text-white"
            }
          >
            Settings
          </NavLink> */}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
