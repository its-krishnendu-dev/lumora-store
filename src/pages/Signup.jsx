
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ShoppingBag } from "lucide-react";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

        {/* Signup Card */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-7 sm:p-9 shadow-sm">

          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">
              Create Account
            </h2>

            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
              Join LUMORA and discover something new.
            </p>
          </div>

          <form className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
              />
            </div>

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
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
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

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 accent-neutral-900 dark:accent-white"
              />

              <label
                htmlFor="terms"
                className="text-sm text-neutral-600 dark:text-neutral-400"
              >
                I agree to the Terms and Conditions and Privacy Policy.
              </label>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 py-3 rounded-lg font-medium hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors duration-200"
            >
              Create Account
            </button>

          </form>

          {/* Login Link */}
          <p className="text-sm text-center text-neutral-600 dark:text-neutral-400 mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-neutral-900 dark:text-white hover:underline"
            >
              Sign In
            </Link>
          </p>

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-neutral-500 mt-7">
          © 2026 LUMORA. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Signup;
