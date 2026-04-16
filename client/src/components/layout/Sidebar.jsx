import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 p-5">
      <h2 className="text-xl font-bold mb-6">Admin</h2>

      <div className="flex flex-col gap-4">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/projects">Projects</Link>
        <Link to="/admin/analytics">Analytics</Link>
        <Link to="/admin/messages">Messages</Link>
      </div>
    </div>
  );
}

export default Sidebar;