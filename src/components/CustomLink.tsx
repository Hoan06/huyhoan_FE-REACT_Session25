import { Link, useLocation, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage";

export default function CustomLink() {
  const location = useLocation();

  if (location.pathname === "/home-page") {
    return <HomePage />;
  } else if (location.pathname === "/") {
    return (
      <div>
        <h2>Đây là CustomLink</h2>
        <Link to="/home-page">Go to HomePage</Link>
      </div>
    );
  } else {
    return <Navigate to="/not-found" replace />;
  }
}
