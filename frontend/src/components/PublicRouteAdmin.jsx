import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function PublicRouteAdmin({ children }) {
  const { loading, user } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (user && user.role==="Admin") return <Navigate to="/admin/dashboard" replace />;

  return children;
}
