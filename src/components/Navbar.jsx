import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-pink-500 font-semibold"
      : "text-gray-700 dark:text-gray-300 hover:text-pink-500 transition";

  return (
    <nav className="w-full fixed top-0 z-50 transition-all duration-300 bg-white dark:bg-black text-black dark:text-white border-b border-gray-200 dark:border-pink-500/20 shadow-sm dark:shadow-none backdrop-blur-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div className="flex items-center gap-2">
<img
  src={logo}
  alt="Logo"
  className="h-10 md:h-12 w-auto object-contain"
/>

          <h1 className="text-2xl font-bold tracking-wide">
            <span className="text-pink-500">Glow</span>
            <span className="text-purple-500">Agency</span>
          </h1>

        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-8 font-medium">

          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/services" className={linkStyle}>Services</NavLink>
          <NavLink to="/casestudies" className={linkStyle}>Case Studies</NavLink>
          <NavLink to="/team" className={linkStyle}>Team</NavLink>
          <NavLink to="/pricing" className={linkStyle}>Pricing</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact</NavLink>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* THEME TOGGLE */}
          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className="hidden md:block px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600 text-sm text-gray-700 dark:text-gray-300 hover:scale-105 transition"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* CTA */}
          <NavLink
            to="/contact"
            className="hidden md:block bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 rounded-full text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            Free Audit
          </NavLink>

          {/* MOBILE MENU */}
          <button
            className="md:hidden text-black dark:text-white text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-pink-500/20 px-6 py-4 space-y-4">

          <NavLink onClick={() => setOpen(false)} to="/" className={linkStyle}>Home</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/services" className={linkStyle}>Services</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/casestudies" className={linkStyle}>Case Studies</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/team" className={linkStyle}>Team</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/pricing" className={linkStyle}>Pricing</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact" className={linkStyle}>Contact</NavLink>

          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className="w-full mt-3 px-4 py-2 border rounded-full text-gray-700 dark:text-gray-300"
          >
            {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

        </div>
      )}
    </nav>
  );
}