import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute() {
  const loggedInUser = useSelector((state) => state.loggedInUser);

  return loggedInUser ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
