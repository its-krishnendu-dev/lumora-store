import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ShoppingBag } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4 py-10 transition-colors duration-300">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center items-center gap-2 mb-8">
          <ShoppingBag size={26} className="text-neutral-900 dark:text-white" />
          <h1 className="text-2xl font-bold tracking-widest text-neutral-900 dark:text-white">
            LUMORA
          </h1>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-7 sm:p-9 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
              Welcome Back
            </h2>

            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
              Sign in to continue shopping with LUMORA.
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-neutral-900 dark:accent-white"
              />

              <label
                htmlFor="remember"
                className="text-sm text-neutral-600 dark:text-neutral-400"
              >
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 py-3 rounded-lg font-medium hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors duration-200"
            >
              Sign In
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-sm text-center text-neutral-600 dark:text-neutral-400 mt-7">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-neutral-900 dark:text-white hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-neutral-500 dark:text-neutral-500 mt-7">
          © 2026 LUMORA. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default Login;
