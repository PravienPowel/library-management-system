import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  // no token means not logged in, so send them to login
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;