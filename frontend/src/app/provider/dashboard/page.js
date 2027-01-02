
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getProviderBookings,
  acceptBooking,
  rejectBooking,
  completeBooking,
} from "../../../lib/api";

// Format date without timezone shifting
function formatBookingDate(date) {
  if (!date) return "Not provided";

  const [year, month, day] = date.split("-");

  if (!year || !month || !day) return date;

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Convert 24-hour time to 12-hour format
function formatBookingTime(time) {
  if (!time) return "Not provided";

  const [hours, minutes] = time.split(":");

  if (hours === undefined || minutes === undefined) return time;

  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function ProviderDashboard() {
  const router = useRouter();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  async function loadBookings() {
    try {
      setError("");
      const data = await getProviderBookings();
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("access");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token) {
      router.push("/login");
      return;
    }

    if (user?.role !== "provider") {
      router.push("/dashboard");
      return;
    }

    loadBookings();
  }, [router]);

  async function handleAction(bookingId, action) {
    try {
      setActionLoading(bookingId);
      setError("");

      if (action === "accept") {
        await acceptBooking(bookingId);
      } else if (action === "reject") {
        await rejectBooking(bookingId);
      } else if (action === "complete") {
        await completeBooking(bookingId);
      }

      await loadBookings();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(null);
    }
  }

  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "completed"
  ).length;

  const rejectedCount = bookings.filter(
    (booking) => booking.status === "rejected"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <p className="font-medium text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white shadow-lg shadow-blue-100 md:p-10">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[30px] border-white/10" />

          <div className="relative">
            <p className="text-sm font-bold tracking-widest text-blue-200">
              SERVICEHUB PROVIDER PANEL
            </p>

            <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Provider Dashboard
            </h1>

            <p className="mt-3 max-w-lg leading-7 text-blue-100">
              Manage customer bookings, respond to service requests and
              keep track of your work.
            </p>

            <Link
              href="/provider/availability"
              className="mt-7 inline-block rounded-xl bg-white px-6 py-3 font-bold text-blue-700 shadow-md transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Manage Availability →
            </Link>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            title="Total Bookings"
            count={bookings.length}
            icon="📋"
            color="blue"
            description="All customer requests"
          />

          <StatCard
            title="Pending"
            count={pendingCount}
            icon="⏳"
            color="amber"
            description="Awaiting your response"
          />

          <StatCard
            title="Confirmed"
            count={confirmedCount}
            icon="📅"
            color="indigo"
            description="Accepted bookings"
          />

          <StatCard
            title="Completed"
            count={completedCount}
            icon="✓"
            color="emerald"
            description="Successfully completed"
          />

        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* BOOKINGS HEADER */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-widest text-blue-600">
              BOOKING MANAGEMENT
            </p>

            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Customer Bookings
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Review and manage your incoming service requests.
            </p>
          </div>

          <button
            onClick={loadBookings}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-blue-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50"
          >
            ↻ Refresh
          </button>
        </div>

        {/* EMPTY STATE */}
        {bookings.length === 0 ? (
          <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              📋
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              No bookings yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              New customer requests will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid gap-6 md:grid-cols-2">

            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >

                {/* BOOKING HEADER */}
                <div className="mb-6 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-blue-600">
                      BOOKING #{booking.id}
                    </p>

                    <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                      {booking.service_name || `Service #${booking.service}`}
                    </h3>
                  </div>

                  <StatusBadge status={booking.status} />
                </div>

                {/* BOOKING DETAILS */}
                <div className="space-y-4 rounded-xl bg-slate-50 p-5">

                  <InfoRow
                    label="Customer"
                    value={booking.customer_name}
                    icon="👤"
                  />

                  <InfoRow
                    label="Address"
                    value={booking.address}
                    icon="📍"
                  />

                  {/* APPOINTMENT DATE AND TIME */}
                  <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wide text-blue-600">
                      Appointment Details
                    </p>

                    <InfoRow
                      label="Appointment Date"
                      value={formatBookingDate(booking.date)}
                      icon="📅"
                    />

                    <div className="mt-3">
                      <InfoRow
                        label="Appointment Time"
                        value={`${formatBookingTime(booking.start_time)} – ${formatBookingTime(booking.end_time)}`}
                        icon="🕒"
                      />
                    </div>
                  </div>

                  <InfoRow
                    label="Availability ID"
                    value={booking.availability}
                    icon="🔖"
                  />

                  <InfoRow
                    label="Notes"
                    value={booking.notes || "No additional notes"}
                    icon="📝"
                  />
                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-6 flex flex-wrap gap-3">

                  {booking.status === "pending" && (
                    <>
                      <button
                        disabled={actionLoading === booking.id}
                        onClick={() => handleAction(booking.id, "accept")}
                        className="flex-1 rounded-xl bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
                      >
                        {actionLoading === booking.id
                          ? "Processing..."
                          : "✓ Accept Booking"}
                      </button>

                      <button
                        disabled={actionLoading === booking.id}
                        onClick={() => handleAction(booking.id, "reject")}
                        className="flex-1 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {booking.status === "confirmed" && (
                    <button
                      disabled={actionLoading === booking.id}
                      onClick={() => handleAction(booking.id, "complete")}
                      className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {actionLoading === booking.id
                        ? "Processing..."
                        : "✓ Mark as Completed"}
                    </button>
                  )}

                  {(booking.status === "completed" ||
                    booking.status === "rejected" ||
                    booking.status === "cancelled") && (
                    <p className="text-sm font-medium text-slate-400">
                      No further actions available.
                    </p>
                  )}

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}


// STATISTICS CARD
function StatCard({ title, count, icon, color, description }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">
            {title}
          </p>

          <p className="mt-3 text-3xl font-extrabold text-slate-900">
            {count}
          </p>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${colors[color]}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-4 text-xs font-medium text-slate-400">
        {description}
      </p>
    </div>
  );
}


// BOOKING INFORMATION ROW
function InfoRow({ label, value, icon }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-base">{icon}</span>

      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold text-slate-700">
          {value ?? "Not provided"}
        </p>
      </div>
    </div>
  );
}


// BOOKING STATUS BADGE
function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    confirmed: "bg-blue-50 text-blue-700 border-blue-200",
    completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
    cancelled: "bg-slate-100 text-slate-600 border-slate-200",
  };

  return (
    <span
      className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${
        styles[status] || "bg-slate-100 text-slate-600 border-slate-200"
      }`}
    >
      {status}
    </span>
  );
}
