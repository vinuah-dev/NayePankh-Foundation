import { Link } from "react-router-dom";
import Wings from "../../components/Wings.jsx";

export default function NotFound() {
  return (
    <div className="container-x grid place-items-center py-28 text-center">
      <Wings size={90} className="text-plume-600 dark:text-plume-400" />
      <h1 className="mt-6 font-display text-5xl font-extrabold">404</h1>
      <p className="mt-2 text-ink-mute dark:text-paper/70">This page flew away.</p>
      <Link to="/" className="btn-primary mt-6">Back home</Link>
    </div>
  );
}
