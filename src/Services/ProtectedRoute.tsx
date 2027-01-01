import { jwtDecode } from "jwt-decode";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { isTokenExpired } from "./Utilities";

interface ProtectedRouteProps {
    children: JSX.Element;
    allowedRoles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
    const token = useSelector((state: any) => state.jwt);
    if (!token || isTokenExpired(token)) {
        return <Navigate to="/login" replace />;
    }
    try {
        const decoded: any = jwtDecode(token);
        if (allowedRoles && !allowedRoles.includes(decoded.accountType)) {
            return <Navigate to="/unauthorized" replace />;
        }
        return children;
    } catch {
        return <Navigate to="/login" replace />;
    }
};

export default ProtectedRoute;
