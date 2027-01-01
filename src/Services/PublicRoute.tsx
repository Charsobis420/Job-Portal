import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { isTokenExpired } from "./Utilities";

interface PublicRouteProps {
    children: JSX.Element;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
    const token = useSelector((state: any) => state.jwt);
    if (token && !isTokenExpired(token)) {
        return <Navigate to="/" replace />;
    }
    return children;
};

export default PublicRoute;
