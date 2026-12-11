import { Navigate, Outlet } from 'react-router-dom';

import useAuth from '../../hooks/useAuth';

function ProtectedRoute({ allowedRoles }) {

  const {
    user,
    isAuthenticated,
    loading
  } = useAuth();

  // Wait until saved authentication state is checked.
  if (loading) {
    return (
      <div className="auth-loading">
        Checking authentication...
      </div>
    );
  }

  // Redirect users who are not logged in.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Restrict access according to the user's role.
  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;