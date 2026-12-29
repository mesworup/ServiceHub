
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getMyAvailability,
  createAvailability,
  deleteAvailability,
} from "../../../lib/api";

export default function ProviderAvailabilityPage() {
  const router = useRouter();

  const [slots, setSlots] = useState([]);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadAvailability() {
    try {
      const data = await getMyAvailability();
      setSlots(data);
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

    loadAvailability();
  }, [router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (startTime >= endTime) {
      setError("End time must be later than start time.");
      return;
    }

    setSaving(true);

    try {
      await createAvailability({
        date,
        start_time: startTime,
        end_time: endTime,
      });

      setMessage("Availability added successfully!");
      setDate("");
      setStartTime("");
      setEndTime("");

      await loadAvailability();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this availability slot?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await deleteAvailability(id);
      setMessage("Availability deleted successfully!");
      await loadAvailability();
    } catch (err) {
      setError(err.message);
    }
  }

  const availableCount = slots.filter(
    (slot) => slot.is_available
  ).length;

  const bookedCount = slots.filter(
    (slot) => !slot.is_available
  ).length;

  return (
    <main className="min-h-screen bg-light-green px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Back navigation */}
        <Link
          href="/provider/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
        >
          ← Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary p-7 text-white shadow-lg sm:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                Provider Workspace
              </p>

              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                Manage Availability
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage your working schedule and let customers know when
                they can book your services.
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl backdrop-blur-sm">
              🗓️
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Total Slots
            </p>
            <p className="mt-2 text-3xl font-bold text-text-main">
              {slots.length}
            </p>
          </div>

          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Available Slots
            </p>
            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {availableCount}
            </p>
          </div>

          <div className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-text-muted">
              Booked Slots
            </p>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              {bookedCount}
            </p>
          </div>
        </div>

        {/* Add Availability Form */}
        <section className="mt-7 rounded-2xl border border-border-soft bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-text-main">
              Add New Availability
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Choose a date and set your available working hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-text-main">
                Date
              </label>

              <input
                type="date"
                required
                min={new Date().toLocaleDateString("en-CA")}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-text-main outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-text-main">
                  Start Time
                </label>

                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-text-main outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-text-main">
                  End Time
                </label>

                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-text-main outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Messages */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {message && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Adding..." : "+ Add Availability"}
            </button>
          </form>
        </section>

        {/* Availability List */}
        <section className="mt-8">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text-main">
                Your Availability Slots
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Manage your existing working schedule.
              </p>
            </div>

            <span className="text-sm font-medium text-text-muted">
              {slots.length} total slot{slots.length !== 1 ? "s" : ""}
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border-soft bg-white py-14">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-primary" />
              <p className="mt-4 text-sm text-text-muted">
                Loading availability...
              </p>
            </div>
          ) : slots.length === 0 ? (
            <div className="rounded-2xl border border-border-soft bg-white px-6 py-14 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-3xl">
                📅
              </div>

              <h3 className="mt-4 text-lg font-bold text-text-main">
                No availability slots yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-text-muted">
                Add your first availability slot using the form above
                so customers can start booking your services.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-2xl border border-border-soft bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                        Availability Date
                      </p>

                      <h3 className="mt-2 text-lg font-bold text-text-main">
                        {new Date(`${slot.date}T00:00:00`).toLocaleDateString(
                          "en-US",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </h3>
                    </div>

                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        slot.is_available
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                      }`}
                    >
                      {slot.is_available ? "Available" : "Booked"}
                    </span>
                  </div>

                  <div className="mt-5 rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                      Working Hours
                    </p>

                    <p className="mt-2 text-base font-bold text-text-main">
                      {slot.start_time.slice(0, 5)} –{" "}
                      {slot.end_time.slice(0, 5)}
                    </p>
                  </div>

                  <div className="mt-4">
                    {slot.is_available ? (
                      <button
                        onClick={() => handleDelete(slot.id)}
                        className="w-full rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        Delete Slot
                      </button>
                    ) : (
                      <div className="rounded-xl bg-blue-50 px-4 py-3 text-center text-xs font-medium text-blue-700">
                        This slot is currently booked and cannot be deleted.
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
