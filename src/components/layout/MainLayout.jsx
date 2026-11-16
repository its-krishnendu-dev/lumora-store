
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function MainLayout() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#111111] dark:text-white">
      <Navbar />

      <main className="mx-auto min-h-[75vh] max-w-7xl px-6 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-neutral-200 bg-neutral-50 px-6 py-8 text-center text-sm text-neutral-600 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-400">
        <p>© 2026 LUMORA. All rights reserved.</p>

        <p className="mt-2 text-xs text-neutral-400">
    Unauthorized copying or reproduction of original content is prohibited.
  </p>
      </footer>
    </div>
  );
}

export default MainLayout;
