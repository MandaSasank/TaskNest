
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <span>404</span>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/dashboard" className="primary-button">Back to dashboard</Link>
    </div>
  );
}
