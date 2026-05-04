import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  // 🔄 Várjuk meg amíg betölt
  if (loading) {
    return <div>Loading...</div>;
  }

  // 🚫 Nincs user → login
  if (!user) {
    return <Navigate to="/" />;
  }

  const userRole = user.role?.toLowerCase().replace("role_", "");

  // 👉 Ha több role engedélyezett
  if (Array.isArray(role)) {
    const allowedRoles = role.map(r => r.toLowerCase());

    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/" />;
    }
  }

  // 👉 Ha egy role van
  else if (role) {
    if (userRole !== role.toLowerCase()) {
      return <Navigate to="/" />;
    }
  }

  return children;
}