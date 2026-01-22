import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  // Development bypass: always show protected content
  return children;
}

export default ProtectedRoute;
