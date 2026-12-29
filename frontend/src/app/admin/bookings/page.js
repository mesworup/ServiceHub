
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAdminBookings } from "../../../lib/api";

export default function AdminBookingsPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const token = localStorage.getItem("access");

    if (!token || user?.role !== "admin") {
      router.replace("/login");
      return;
    }

    loadBookings("");
  }, [router]);

  async function loadBookings(status) {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminBookings(status);
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(event) {
    const status = event.target.value;
    setFilter(status);
    loadBookings(status);
  }

  function formatDate(date) {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleString();
  }

  function getStatusStyle(status) {
    const styles = {
      pending: "bg-amber-50 text-amber-700 ring-amber-200",
      confirmed: "bg-blue-50 text-blue-700 ring-blue-200",
      completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      rejected: "bg-red-50 text-red-700 ring-red-200",
      cancelled: "bg-slate-100 text-slate-600 ring-slate-200",
    };

    return styles[status] || "bg-slate-100 text-slate-600 ring-slate-200";
  }

  const statusCounts = {
    pending: bookings.filter((booking) => booking.status === "pending").length,
    confirmed: bookings.filter((booking) => booking.status === "confirmed").length,
    completed: bookings.filter((booking) => booking.status === "completed").length,
    cancelled: bookings.filter((booking) => booking.status === "cancelled").length,
  };

  return (
    <main className="min-h-screen bg-light-green px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Back navigation */}
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
        >
          <span>←</span>
          Back to Admin Dashboard
        </Link>

        {/* Page header */}
        <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary p-7 text-white shadow-lg sm:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                Administration
              </p>

              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                Booking Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Monitor customer bookings, track their status, and oversee
                platform activity from one place.
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl backdrop-blur-sm">
              📋
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Displayed Bookings
            </p>
            <p className="mt-2 text-3xl font-bold text-text-main">
              {bookings.length}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Based on selected filter
            </p>
          </div>

          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Pending
            </p>
            <p className="mt-2 text-3xl font-bold text-amber-600">
              {statusCounts.pending}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Awaiting provider action
            </p>
          </div>

          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Confirmed
            </p>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              {statusCounts.confirmed}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Accepted bookings
            </p>
          </div>

          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Completed
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {statusCounts.completed}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Finished bookings
            </p>
          </div>
        </div>

        {/* Filter section */}
        <div className="mt-7 rounded-2xl border border-border-soft bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-text-main">
                All Bookings
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                View and filter bookings by their current status.
              </p>
            </div>

            <div className="w-full sm:w-56">
              <label
                htmlFor="booking-filter"
                className="mb-2 block text-xs font-semibold uppercase tracking-wide text-text-muted"
              >
                Filter by status
              </label>

              <select
                id="booking-filter"
                value={filter}
                onChange={handleFilterChange}
                className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm font-medium text-text-main outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="">All Bookings</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-primary" />
              <p className="mt-4 text-sm font-medium text-text-muted">
                Loading bookings...
              </p>
            </div>
          ) : bookings.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-3xl">
                📭
              </div>

              <h3 className="mt-4 text-lg font-bold text-text-main">
                No bookings found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-text-muted">
                There are no bookings matching the selected status.
                Try selecting another filter.
              </p>
            </div>
          ) : (
            /* Bookings table */
            <div className="mt-6 overflow-x-auto rounded-xl border border-border-soft">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-text-muted">
                  <tr>
                    <th className="px-5 py-4 font-bold">Booking ID</th>
                    <th className="px-5 py-4 font-bold">Customer</th>
                    <th className="px-5 py-4 font-bold">Provider</th>
                    <th className="px-5 py-4 font-bold">Service</th>
                    <th className="px-5 py-4 font-bold">Address</th>
                    <th className="px-5 py-4 font-bold">Status</th>
                    <th className="px-5 py-4 font-bold">Created At</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border-soft">
                  {bookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="transition hover:bg-blue-50/50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-bold text-primary">
                        #{booking.id}
                      </td>

                      <td className="px-5 py-4 font-medium text-text-main">
                        {booking.customer_name ||
                          `User ${booking.customer}`}
                      </td>

                      <td className="px-5 py-4 font-medium text-text-main">
                        {booking.provider_name ||
                          `Provider ${booking.provider}`}
                      </td>

                      <td className="px-5 py-4 font-medium text-text-main">
                        {booking.service_name ||
                          `Service ${booking.service}`}
                      </td>

                      <td className="max-w-xs truncate px-5 py-4 text-text-muted">
                        {booking.address || "—"}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${getStatusStyle(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-text-muted">
                        {formatDate(booking.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && bookings.length > 0 && (
            <p className="mt-4 text-xs text-text-muted">
              Showing {bookings.length} booking
              {bookings.length !== 1 ? "s" : ""}.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
