
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getAdminUsers } from "../../../lib/api";

export default function AdminUsersPage() {
  const router = useRouter();

  const [users, setUsers] = useState([]);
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

    async function loadUsers() {
      try {
        const data = await getAdminUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, [router]);

  const customers = users.filter(
    (user) => user.role === "customer"
  ).length;

  const providers = users.filter(
    (user) => user.role === "provider"
  ).length;

  if (loading) {
    return (
      <main className="min-h-screen bg-light-green flex items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-primary" />
          <p className="font-medium text-text-muted">
            Loading users...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-light-green px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Back navigation */}
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark"
        >
          <span className="text-lg">←</span>
          Back to Admin Dashboard
        </Link>

        {/* Page header */}
        <section className="relative mt-6 mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary p-8 text-white shadow-lg sm:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-blue-100">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              SERVICEHUB ADMIN PANEL
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Manage Users
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              View registered customers and service providers and monitor
              their account status.
            </p>
          </div>
        </section>

        {/* Error message */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-5">
            <p className="font-semibold text-red-700">
              Unable to load users
            </p>
            <p className="mt-1 text-sm text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-3 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-text-main">
              User Overview
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Summary of registered platform accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <StatCard
              title="Total Users"
              value={users.length}
              icon="👥"
              description="All registered accounts"
            />

            <StatCard
              title="Customers"
              value={customers}
              icon="🧑"
              description="Registered customers"
            />

            <StatCard
              title="Providers"
              value={providers}
              icon="🛠️"
              description="Registered service providers"
            />
          </div>
        </section>

        {/* Users table */}
        <section className="overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">

          <div className="flex flex-col gap-2 border-b border-border-soft p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text-main">
                Registered Users
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                User accounts registered on ServiceHub.
              </p>
            </div>

            <span className="w-fit rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
              {users.length} Users
            </span>
          </div>

          {users.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-3xl">
                👥
              </div>
              <h3 className="mt-4 font-bold text-text-main">
                No users found
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Registered users will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-50">
                  <tr className="text-xs uppercase tracking-wider text-text-muted">
                    <th className="px-6 py-4 font-semibold">User ID</th>
                    <th className="px-6 py-4 font-semibold">Username</th>
                    <th className="px-6 py-4 font-semibold">Email Address</th>
                    <th className="px-6 py-4 font-semibold">Role</th>
                    <th className="px-6 py-4 font-semibold">Account Status</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-t border-border-soft transition hover:bg-blue-50/50"
                    >
                      <td className="px-6 py-5 font-medium text-text-muted">
                        #{user.id}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light font-bold text-primary">
                            {user.username?.charAt(0).toUpperCase() || "U"}
                          </div>
                          <span className="font-semibold text-text-main">
                            {user.username}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-text-muted">
                        {user.email || "—"}
                      </td>

                      <td className="px-6 py-5">
                        <RoleBadge role={user.role} />
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                            user.is_active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              user.is_active
                                ? "bg-emerald-500"
                                : "bg-red-500"
                            }`}
                          />
                          {user.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-border-soft bg-slate-50 px-6 py-4">
            <p className="text-xs text-text-muted">
              Showing {users.length} registered account
              {users.length !== 1 ? "s" : ""}.
            </p>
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
            {value}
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

function RoleBadge({ role }) {
  const styles = {
    admin: "bg-purple-50 text-purple-700",
    customer: "bg-blue-50 text-blue-700",
    provider: "bg-indigo-50 text-indigo-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        styles[role] || "bg-slate-100 text-slate-600"
      }`}
    >
      {role}
    </span>
  );
}
