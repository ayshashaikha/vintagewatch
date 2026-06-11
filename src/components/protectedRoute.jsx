import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    // Check localStorage to see if a user is currently logged in
    const currentUser = localStorage.getItem("currentUser");

    // If currentUser exists, render the component (e.g., Home, Watches)
    // If not, redirect them to the login page (or "/" for register)
    if (currentUser) {
        return children;
    } else {
        return <Navigate to="/login" replace />;
    }
}