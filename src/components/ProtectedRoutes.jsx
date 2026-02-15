import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoutes = ({auth}) => {
    console.log("Auth",auth);
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes