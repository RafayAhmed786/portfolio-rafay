import { analytics } from "../../data/mockData";

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="bg-gray-800 p-5 rounded-xl">
        <h2>Total Visitors</h2>
        <p className="text-3xl">{analytics.totalVisitors}</p>
      </div>
    </div>
  );
}

export default Dashboard;