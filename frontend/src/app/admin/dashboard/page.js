
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getAdminDashboard } from "../../../lib/api";

export default function AdminDashboard() {
  const router = useRouter();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token) {
      router.push("/login");
      return;
    }

    if (user?.role !== "admin") {
      router.push("/dashboard");
      return;
    }

    async function loadStats() {
      try {
        const data = await getAdminDashboard();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen bg-light-green flex items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-primary" />
          <p className="font-medium text-text-muted">
            Loading admin dashboard...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-light-green px-6 py-10">
        <div className="mx-auto max-w-6xl rounded-2xl border border-red-100 bg-white p-6">
          <h2 className="font-bold text-red-700">Unable to load dashboard</h2>
          <p className="mt-2 text-sm text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  if (!stats) return null;

  const cards = [
    {
      title: "Total Users",
      value: stats.total_users,
      icon: "👥",
      description: "Registered accounts",
    },
    {
      title: "Customers",
      value: stats.total_customers,
      icon: "🧑",
      description: "Service customers",
    },
    {
      title: "Providers",
      value: stats.total_providers,
      icon: "🛠️",
      description: "Service providers",
    },
    {
      title: "Total Services",
      value: stats.total_services,
      icon: "📋",
      description: "Listed services",
    },
    {
      title: "Active Services",
      value: stats.active_services,
      icon: "✅",
      description: "Currently available",
    },
    {
      title: "Total Bookings",
      value: stats.total_bookings,
      icon: "📅",
      description: "Platform bookings",
    },
  ];

  const bookingStatuses = [
    {
      title: "Pending",
      value: stats.pending_bookings,
      color: "bg-amber-50 text-amber-700 border-amber-100",
    },
    {
      title: "Confirmed",
      value: stats.confirmed_bookings,
      color: "bg-blue-50 text-blue-700 border-blue-100",
    },
    {
      title: "Completed",
      value: stats.completed_bookings,
      color: "bg-emerald-50 text-emerald-700 border-emerald-100",
    },
    {
      title: "Rejected",
      value: stats.rejected_bookings,
      color: "bg-red-50 text-red-700 border-red-100",
    },
  ];

  return (
    <main className="min-h-screen bg-light-green px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <section className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary p-8 text-white shadow-lg sm:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-blue-100">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              SERVICEHUB ADMIN PANEL
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Admin Dashboard
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Manage your platform, monitor user activity and keep track of
              service bookings from one place.
            </p>
          </div>
        </section>

        {/* Platform statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-text-main">
              Platform Overview
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              A summary of your ServiceHub platform.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <StatCard
                key={card.title}
                title={card.title}
                value={card.value}
                icon={card.icon}
                description={card.description}
              />
            ))}
          </div>
        </section>

        {/* Booking overview */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-text-main">
              Booking Overview
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Track bookings by their current status.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bookingStatuses.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-text-muted">
                    {item.title}
                  </p>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${item.color}`}
                  >
                    {item.title}
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold text-text-main">
                  {item.value ?? 0}
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Bookings
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Management */}
        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-text-main">
              Management
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Access and manage different areas of the platform.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ManagementCard
              icon="🛠️"
              title="Manage Services"
              description="Create, update, activate or remove services offered on ServiceHub."
              href="/admin/services"
            />

            <ManagementCard
              icon="👥"
              title="Manage Users"
              description="View registered customers and service providers."
              href="/admin/users"
            />

            <ManagementCard
              icon="📅"
              title="Manage Bookings"
              description="Monitor all customer bookings and review their statuses."
              href="/admin/bookings"
            />
          </div>
        </section>

      </div>
    </main>
  );
}

function StatCard({ title, value, icon, description }) {
  return (
    <div className="group rounded-2xl border border-border-soft bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-text-muted">
            {title}
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-text-main">
            {value ?? 0}
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-text-muted">
        {description}
      </p>
    </div>
  );
}

function ManagementCard({ icon, title, description, href }) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-border-soft bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl transition group-hover:bg-blue-100">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-text-main">
        {title}
      </h3>

      <p className="mt-2 min-h-12 text-sm leading-6 text-text-muted">
        {description}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-border-soft pt-4">
        <span className="text-sm font-semibold text-primary">
          Open Management
        </span>
        <span className="text-lg text-primary transition group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
