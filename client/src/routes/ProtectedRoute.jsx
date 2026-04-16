import { Navigate } from "react-router-dom";

const isAuthenticated = true; // dummy for now

function ProtectedRoute({ children }) {
  return isAuthenticated ? children : <Navigate to="/admin/login" />;
}

export default ProtectedRoute;