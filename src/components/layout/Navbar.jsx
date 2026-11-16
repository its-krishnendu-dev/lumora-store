import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingBag, Heart, Menu, X, Moon, Sun } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("lumora-theme") === "dark";
  });

  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const wishlistCount = wishlistItems.length;

  useEffect(() => {
    localStorage.setItem("lumora-theme", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const linkStyle = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-black dark:hover:text-white ${
      isActive
        ? "text-black dark:text-white"
        : "text-neutral-600 dark:text-neutral-400"
    }`;

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-lg dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-widest text-neutral-900 dark:text-white sm:text-2xl"
        >
          LUMORA.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkStyle}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Login */}
          <Link
            to="/login"
            className="hidden text-sm font-medium text-neutral-700 transition hover:text-black dark:text-neutral-300 dark:hover:text-white sm:block"
          >
            Login
          </Link>

          {/* Sign Up */}
          <Link
            to="/signup"
            className="hidden rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 sm:block"
          >
            Sign Up
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative text-neutral-700 dark:text-neutral-300"
            aria-label="Wishlist"
          >
            <Heart size={21} />

            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] text-white dark:bg-white dark:text-neutral-900">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-neutral-700 dark:text-neutral-300"
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={21} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] text-white dark:bg-white dark:text-neutral-900">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-full p-1.5 text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800 sm:p-2"
          >
            {isDark ? (
              <Sun size={21} className="text-amber-400" />
            ) : (
              <Moon size={21} />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="border-t border-neutral-200 bg-white px-5 py-5 dark:border-neutral-800 dark:bg-neutral-950 md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-neutral-200 px-6 py-5 dark:border-neutral-800 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="border-t border-neutral-200 pt-5 dark:border-neutral-800">
              {/* Mobile Login */}
              <Link
                to="/login"
                onClick={closeMenu}
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300"
              >
                Login
              </Link>

              {/* Mobile Sign Up */}
              <Link
                to="/signup"
                onClick={closeMenu}
                className="mt-4 block rounded-md bg-neutral-900 px-4 py-3 text-center text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
