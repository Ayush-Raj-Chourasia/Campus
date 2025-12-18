import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // Development bypass mode - set VITE_DEV_BYPASS=true in .env to skip authentication
  const devBypass = import.meta.env.VITE_DEV_BYPASS === 'true';
  
  if (devBypass) {
    // In dev bypass mode, create mock session data if not exists
    if (!sessionStorage.getItem('authToken')) {
      sessionStorage.setItem('authToken', 'dev-bypass-token');
      sessionStorage.setItem('currentUser', JSON.stringify({
        id: 'dev-user-id',
        name: 'Frontend Developer',
        email: 'dev@frontend.local',
        college: 'IIT Delhi',
        verified: true,
        trustScore: 100,
        avatar: null
      }));
    }
    return <>{children}</>;
  }
  
  const token = sessionStorage.getItem('authToken');
  const currentUser = sessionStorage.getItem('currentUser');
  
  if (!token || !currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};
