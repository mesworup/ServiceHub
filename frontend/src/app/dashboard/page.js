
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  cancelBooking,
  getMyBookings,
  getMyReviews,
  createReview,
} from "../../lib/api";

export default function DashboardPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewError, setReviewError] = useState("");

  async function loadBookings() {
    try {
      const [customerBookings, customerReviews] = await Promise.all([
        getMyBookings(),
        getMyReviews(),
      ]);

      setBookings(customerBookings);
      setReviews(customerReviews);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!localStorage.getItem("access")) {
      router.push("/login");
      return;
    }

    loadBookings();
  }, [router]);

  async function handleCancel(id) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      await cancelBooking(id);
      await loadBookings();
    } catch (err) {
      setError(err.message);
    }
  }

  function openReviewForm(bookingId) {
    setSelectedBooking(bookingId);
    setRating(5);
    setComment("");
    setReviewError("");
    setReviewMessage("");
  }

  async function handleSubmitReview(bookingId) {
    if (rating < 1 || rating > 5) {
      setReviewError("Please select a rating between 1 and 5.");
      return;
    }

    setSubmitting(true);
    setReviewError("");
    setReviewMessage("");

    try {
      const newReview = await createReview({
        booking: bookingId,
        rating,
        comment,
      });

      setReviews((previous) => [...previous, newReview]);
      setSelectedBooking(null);
      setComment("");
      setRating(5);
      setReviewMessage("Your review was submitted successfully!");
    } catch (err) {
      setReviewError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const activeCount = bookings.filter(
    (booking) =>
      booking.status === "pending" || booking.status === "confirmed"
  ).length;

  const completedCount = bookings.filter(
    (booking) => booking.status === "completed"
  ).length;

  function getStatusStyle(status) {
    const styles = {
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      confirmed: "bg-blue-50 text-blue-700 border-blue-200",
      completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
      cancelled: "bg-slate-100 text-slate-600 border-slate-200",
      rejected: "bg-red-50 text-red-700 border-red-200",
    };

    return styles[status] || "bg-slate-100 text-slate-600 border-slate-200";
  }

  function formatBookingDate(date) {
    if (!date) return "Not available";

    const [year, month, day] = date.split("-");
    const localDate = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

    return localDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function formatBookingTime(time) {
    if (!time) return "Not available";

    const [hours, minutes] = time.split(":");

    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  function getBookingReview(bookingId) {
    return reviews.find(
      (review) => String(review.booking) === String(bookingId)
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-8 text-white shadow-lg shadow-blue-100 md:p-10">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[30px] border-white/10" />

          <div className="relative">
            <p className="text-sm font-bold tracking-widest text-blue-200">
              CUSTOMER PANEL
            </p>

            <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">
              My Dashboard
            </h1>

            <p className="mt-3 max-w-lg leading-7 text-blue-100">
              Welcome back! Manage your bookings and keep track of your
              home service requests.
            </p>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Bookings
                </p>

                <p className="mt-3 text-3xl font-extrabold text-slate-900">
                  {bookings.length}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                📋
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-slate-400">
              All your service requests
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Active Bookings
                </p>

                <p className="mt-3 text-3xl font-extrabold text-blue-600">
                  {activeCount}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                📅
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-slate-400">
              Pending and confirmed requests
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Completed Bookings
                </p>

                <p className="mt-3 text-3xl font-extrabold text-emerald-600">
                  {completedCount}
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                ✓
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-slate-400">
              Successfully completed services
            </p>
          </div>

        </div>

        {/* BOOKINGS SECTION */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600">
                BOOKING MANAGEMENT
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                My Bookings
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                View and manage your service requests.
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              {bookings.length} Bookings
            </div>
          </div>

          {loading && (
            <div className="mt-8 flex items-center gap-3 rounded-xl bg-slate-50 p-6">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
              <p className="text-sm font-medium text-slate-500">
                Loading your bookings...
              </p>
            </div>
          )}

          {error && (
            <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {!loading && !error && bookings.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                📋
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No bookings yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Your service bookings will appear here once you make a booking.
              </p>

              <button
                onClick={() => router.push("/services")}
                className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Explore Services →
              </button>
            </div>
          )}

          {/* BOOKING CARDS */}
          <div className="mt-7 space-y-5">
            {bookings.map((booking) => {
              const existingReview = getBookingReview(booking.id);
              const isReviewOpen = selectedBooking === booking.id;

              return (
                <div
                  key={booking.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md md:p-6"
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    {/* BOOKING INFORMATION */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-bold text-slate-900">
                          {booking.service_name || `Service #${booking.service}`}
                        </h3>

                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-slate-500">
                        Booking ID:{" "}
                        <span className="font-semibold text-slate-700">
                          #{booking.id}
                        </span>
                      </p>

                      <p className="mt-2 text-sm text-slate-500">
                        Provider:{" "}
                        <span className="font-medium text-slate-700">
                          {booking.provider_name || `Provider #${booking.provider}`}
                        </span>
                      </p>

                      {/* APPOINTMENT DATE AND TIME */}
                      <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                        <p className="text-xs font-bold tracking-wider text-blue-600">
                          APPOINTMENT DETAILS
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
                          <div>
                            <p className="text-xs font-medium text-slate-500">
                              Date
                            </p>

                            <p className="mt-1 text-sm font-bold text-slate-800">
                              📅 {formatBookingDate(booking.date)}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-medium text-slate-500">
                              Time
                            </p>

                            <p className="mt-1 text-sm font-bold text-slate-800">
                              🕒 {formatBookingTime(booking.start_time)} -{" "}
                              {formatBookingTime(booking.end_time)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-slate-500">
                        Address:{" "}
                        <span className="font-medium text-slate-700">
                          {booking.address}
                        </span>
                      </p>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex shrink-0 flex-wrap items-center gap-3">
                      {(booking.status === "pending" ||
                        booking.status === "confirmed") && (
                        <button
                          onClick={() => handleCancel(booking.id)}
                          className="rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
                        >
                          Cancel Booking
                        </button>
                      )}

                      {booking.status === "completed" && !existingReview && (
                        <button
                          onClick={() => openReviewForm(booking.id)}
                          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                        >
                          ⭐ Write a Review
                        </button>
                      )}

                      {existingReview && (
                        <span className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700">
                          ✓ Reviewed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* EXISTING REVIEW */}
                  {existingReview && (
                    <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                      <p className="text-xs font-bold tracking-wider text-emerald-700">
                        YOUR REVIEW
                      </p>

                      <p className="mt-2 text-xl tracking-widest text-amber-500">
                        {"★".repeat(existingReview.rating)}
                        <span className="text-slate-300">
                          {"★".repeat(5 - existingReview.rating)}
                        </span>
                      </p>

                      {existingReview.comment && (
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {existingReview.comment}
                        </p>
                      )}
                    </div>
                  )}

                  {/* REVIEW FORM */}
                  {isReviewOpen && (
                    <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                      <h4 className="text-lg font-bold text-slate-900">
                        Rate your experience
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        How was your service?
                      </p>

                      {/* STAR RATING */}
                      <div className="mt-4 flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            disabled={submitting}
                            onClick={() => setRating(star)}
                            aria-label={`Rate ${star} out of 5 stars`}
                            className={`text-3xl transition hover:scale-110 ${
                              star <= rating
                                ? "text-amber-400"
                                : "text-slate-300"
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>

                      <p className="mt-2 text-sm font-semibold text-slate-600">
                        {rating} out of 5 stars
                      </p>

                      {/* COMMENT */}
                      <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience (optional)..."
                        rows={4}
                        disabled={submitting}
                        className="mt-4 w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />

                      {reviewError && (
                        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                          {reviewError}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          onClick={() => handleSubmitReview(booking.id)}
                          disabled={submitting}
                          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {submitting ? "Submitting..." : "Submit Review"}
                        </button>

                        <button
                          onClick={() => {
                            setSelectedBooking(null);
                            setReviewError("");
                          }}
                          disabled={submitting}
                          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {reviewMessage && (
            <p className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
              {reviewMessage}
            </p>
          )}

        </div>
      </div>
    </section>
  );
}
