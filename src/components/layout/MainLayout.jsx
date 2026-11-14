
import { useEffect, useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

function MainLayout() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("lumora-theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("lumora-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const navLinkClass = ({ isActive }) =>
    `transition-colors hover:text-amber-600 ${
      isActive
        ? "text-amber-600"
        : "text-slate-700 dark:text-slate-300"
    }`;

  return (
    <div
      className={`${isDark ? "dark" : ""} min-h-screen`}
    >
      <div className="min-h-screen bg-white text-slate-900 dark:bg-[#111111] dark:text-white">
        <nav className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5 dark:border-white/10 dark:bg-[#171717]">
          <NavLink to="/" className="text-2xl font-bold tracking-widest">
            LUMORA
          </NavLink>

          <div className="flex items-center gap-6">
            <div className="hidden gap-6 text-sm font-medium sm:flex">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>

              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>

              <NavLink to="/wishlist" className={navLinkClass}>
                Wishlist
              </NavLink>

              <NavLink to="/cart" className={navLinkClass}>
                Cart
              </NavLink>
            </div>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="rounded-full border border-slate-200 p-2 transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
            >
              {isDark ? (
                <Sun size={20} className="text-amber-400" />
              ) : (
                <Moon size={20} className="text-slate-700" />
              )}
            </button>
          </div>
        </nav>

        <main className="mx-auto min-h-[75vh] max-w-7xl px-6 py-10">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 bg-slate-50 px-6 py-8 text-center text-slate-600 dark:border-white/10 dark:bg-[#171717] dark:text-slate-400">
          <p>© 2026 LUMORA. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default MainLayout;
