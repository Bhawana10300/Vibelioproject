import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Protected({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/register" />;
  }

  return children;
}