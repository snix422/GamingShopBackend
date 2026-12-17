import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

type ProtectedRouteProps = {
  allowedRoles?: string[];
};

const ProtectedRoutes: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, user, isAuthLoading } = useAuth();
  const location = useLocation();

  if (isAuthLoading) {
    return <div>Ładowanie sesji...</div>; // lub Twój Spinner / SuspenseLayout
  }

  // 1. Niezalogowany -> odesłanie na /login z zapamiętaniem skąd przyszedł
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Zalogowany, ale brak wymaganej roli (np. zwykły User wchodzi na /admin)
  if (
    allowedRoles &&
    (!user?.roleName || !allowedRoles.includes(user.roleName))
  ) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
