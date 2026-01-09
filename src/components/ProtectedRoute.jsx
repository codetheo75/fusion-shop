import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, requireOnboarding = false }) => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (requireOnboarding && !user.hasCompletedOnboarding) {
        return <Navigate to="/onboarding" replace />;
    }

    return children;
};

export default ProtectedRoute;
