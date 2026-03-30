import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRouteAdmin({ children }) {
  const { loading, user } = useAuth();

  if (loading) return <p>Loading...</p>;

  // Not logged in go to login
  if (!user) return <Navigate to="/admin/login" replace />;

  // Logged in but NOT admin redirecting to user home page (or 403 page)
  if (user.role !== "Admin") return <Navigate to="/home" replace />;

  // Logged in AND admin 
  return children;
}
