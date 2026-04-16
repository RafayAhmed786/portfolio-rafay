import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

function AdminLayout() {
  return (
    <div className="flex bg-gray-900 text-white min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;