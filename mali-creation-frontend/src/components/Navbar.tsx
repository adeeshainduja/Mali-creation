import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/gallery", label: "Gallery" },
  { path: "/services", label: "Services" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const getAdminPath = () => {
    return localStorage.getItem("mali_token")
      ? "/admin/dashboard"
      : "/admin/login";
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-primary font-bold border-b-2 border-primary pb-1"
      : "text-textMuted hover:text-primary transition-colors";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-yellow-100 shadow-soft">
      <nav className="container-custom flex items-center justify-between py-4">
        <Link to="/" className="text-2xl md:text-3xl font-extrabold text-primary">
          Mali Creation
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}

          <NavLink to={getAdminPath()} className="text-textMuted hover:text-primary">
            Admin
          </NavLink>
        </div>

        <Link
          to="/contact"
          className="hidden md:inline-block bg-primaryContainer text-primary px-5 py-2 rounded-full font-semibold hover:shadow-glow transition"
        >
          Get Started
        </Link>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="md:hidden rounded-full border border-yellow-200 px-4 py-2 text-sm font-bold text-primary"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          Menu
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-white border-t border-yellow-100 px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block text-textMuted hover:text-primary font-medium"
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to={getAdminPath()}
            onClick={() => setOpen(false)}
            className="block text-textMuted hover:text-primary font-medium"
          >
            Admin
          </NavLink>
        </div>
      )}
    </header>
  );
};

export default Navbar;
