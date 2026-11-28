import { Navigate, Outlet, useLocation } from "react-router-dom";

function ProtectedRoute() {
  const location = useLocation();

  // Check for the real API authentication token.
  const token = sessionStorage.getItem("nexcart-token");

  // Check for the authenticated admin user.
  const storedUser = sessionStorage.getItem("nexcart-auth-user");

  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const isAuthenticated =
    Boolean(token) && user?.role?.toLowerCase() === "admin";

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
