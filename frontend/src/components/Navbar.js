
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    function loadUser() {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem("user");
          setUser(null);
        }
      } else {
        setUser(null);
      }

      setMounted(true);
    }

    loadUser();

    window.addEventListener("authChange", loadUser);
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("authChange", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  function logout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");

    setUser(null);
    window.dispatchEvent(new Event("authChange"));

    router.push("/login");
  }

  const dashboardLink =
    user?.role === "provider"
      ? "/provider/dashboard"
      : user?.role === "admin"
        ? "/admin/dashboard"
        : "/dashboard";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-extrabold text-white shadow-md shadow-blue-200 transition group-hover:bg-blue-700">
            S
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Service<span className="text-blue-600">Hub</span>
          </span>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
          <Link
            href="/"
            className="text-slate-600 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/services"
            className="text-slate-600 transition hover:text-blue-600"
          >
            Services
          </Link>

          {mounted && user && (
            <Link
              href={dashboardLink}
              className="text-slate-600 transition hover:text-blue-600"
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* AUTHENTICATION BUTTONS */}
        <div className="flex items-center gap-3">
          {!mounted ? null : user ? (
            <>
              <span className="hidden rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 sm:block">
                {user.username}
                <span className="ml-1 text-blue-500">
                  ({user.role})
                </span>
              </span>

              <button
                onClick={logout}
                className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 sm:block"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
