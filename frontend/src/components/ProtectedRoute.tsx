import { Alert } from '@mui/material';
import { Navigate } from 'react-router-dom';
import { Role } from '../types';
import { useAuth } from '../state/AuthContext';

export default function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: Role }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (role && user.role !== role) {
    return <Alert severity="error">You do not have permission to open this page.</Alert>;
  }
  return <>{children}</>;
}
