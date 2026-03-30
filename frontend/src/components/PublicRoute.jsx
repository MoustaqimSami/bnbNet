import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function PublicRoute({ children }) {
  const { loading, user } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (user) return <Navigate to="/home" replace />;

  return children;
}
