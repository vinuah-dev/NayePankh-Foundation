import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import Wings from "./Wings.jsx";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-white/50 dark:border-white/10 dark:bg-white/5">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-plume-600 dark:text-plume-400"><Wings size={26} /></span>
            <span className="font-display text-lg font-extrabold">NayePankh</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-ink-mute dark:text-paper/60">
            Giving new wings to changemakers through education, awareness and community action.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-display font-bold">Explore</h4>
          <ul className="space-y-2 text-sm text-ink-mute dark:text-paper/60">
            <li><Link to="/about" className="hover:text-plume-600">About</Link></li>
            <li><Link to="/events" className="hover:text-plume-600">Events</Link></li>
            <li><Link to="/campaigns" className="hover:text-plume-600">Campaigns</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display font-bold">Get involved</h4>
          <ul className="space-y-2 text-sm text-ink-mute dark:text-paper/60">
            <li><Link to="/register" className="hover:text-plume-600">Volunteer</Link></li>
            <li><Link to="/contact" className="hover:text-plume-600">Contact</Link></li>
            <li><Link to="/login" className="hover:text-plume-600">Member login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display font-bold">Reach us</h4>
          <p className="text-sm text-ink-mute dark:text-paper/60">hello@nayepankh.org</p>
          <p className="text-sm text-ink-mute dark:text-paper/60">Nagpur, Maharashtra</p>
        </div>
      </div>
      <div className="border-t border-black/5 py-5 text-center text-xs text-ink-mute dark:border-white/10 dark:text-paper/50">
        Built with <Heart size={12} className="inline text-marigold-500" /> for NayePankh Foundation · © {new Date().getFullYear()}
      </div>
    </footer>
  );
}
