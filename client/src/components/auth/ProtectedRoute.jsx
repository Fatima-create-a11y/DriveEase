
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

function ProtectedRoute({ allowedRoles }) {
  const {
    user,
    isAuthenticated,
    loading,
  } = useAuth();

  const location = useLocation();

  // Wait until saved authentication state is checked.
  if (loading) {
    return (
      <div className="auth-loading">
        Checking authentication...
      </div>
    );
  }

  // Redirect unauthenticated users to login.
  // Preserve the page they originally wanted to visit.
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Redirect users who do not have the required role.
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    const redirectPath =
      user?.role === 'admin' ? '/admin' : '/customer';

    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
