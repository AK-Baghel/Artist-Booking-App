import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-700 bg-slate-950/90 backdrop-blur">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
    <Link
      to="/"
      className="text-2xl font-bold text-violet-400"
    >
      ArtistHub
    </Link>

    <div className="flex items-center gap-6">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "font-semibold text-violet-400"
            : "text-slate-300 hover:text-white"
        }
      >
        Artists
      </NavLink>

      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          isActive
            ? "font-semibold text-violet-400"
            : "text-slate-300 hover:text-white"
        }
      >
        My Bookings
      </NavLink>
    </div>
  </div>
</nav>
  );
};

export default Navbar;