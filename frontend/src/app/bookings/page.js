
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  getServices,
  getProviders,
  getProviderAvailability,
  createBooking,
} from "../../lib/api";

export default function BookingPage() {
  const router = useRouter();

  const [services, setServices] = useState([]);
  const [providers, setProviders] = useState([]);
  const [availability, setAvailability] = useState([]);

  const [selectedService, setSelectedService] = useState("");
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");

  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load services and providers
  useEffect(() => {
    if (!localStorage.getItem("access")) {
      router.push("/login");
      return;
    }

    async function loadData() {
      try {
        const [serviceData, providerData] = await Promise.all([
          getServices(),
          getProviders(),
        ]);

        setServices(serviceData);
        setProviders(providerData);

        const params = new URLSearchParams(window.location.search);
        const serviceId = params.get("service");

        if (
          serviceId &&
          serviceData.some((service) => String(service.id) === serviceId)
        ) {
          setSelectedService(serviceId);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [router]);

  // Find selected service
  const currentService = services.find(
    (service) => String(service.id) === selectedService
  );

  // Filter providers offering selected service
  const filteredProviders = useMemo(() => {
    if (!currentService) return [];

    return providers.filter((provider) => {
      const offersService = provider.services?.some(
        (serviceName) =>
          serviceName.toLowerCase() === currentService.name.toLowerCase()
      );

      return provider.is_available && offersService;
    });
  }, [providers, currentService]);

  // Load availability when provider changes
  useEffect(() => {
    if (!selectedProvider) {
      setAvailability([]);
      return;
    }

    async function loadAvailability() {
      setLoadingSlots(true);
      setSelectedAvailability("");
      setError("");

      try {
        const data = await getProviderAvailability(selectedProvider);

        setAvailability(
          data.filter((slot) => slot.is_available)
        );
      } catch (err) {
        setError(err.message);
        setAvailability([]);
      } finally {
        setLoadingSlots(false);
      }
    }

    loadAvailability();
  }, [selectedProvider]);

  // Submit booking
  async function handleBooking(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      !selectedService ||
      !selectedProvider ||
      !selectedAvailability ||
      !address.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setSubmitting(true);

    try {
      await createBooking({
        service: Number(selectedService),
        provider: Number(selectedProvider),
        availability: Number(selectedAvailability),
        address: address.trim(),
        notes: notes.trim(),
      });

      setSuccess("Your booking has been created successfully!");

      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function formatDate(date) {
    if (!date) return "Date not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-NP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-light-green">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-primary" />
          <p className="mt-4 text-sm font-medium text-text-muted">
            Loading booking information...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-light-green px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Hero Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary px-6 py-10 text-white shadow-lg sm:px-10 sm:py-12">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative z-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-100 transition hover:text-white"
            >
              ← Back to Services
            </Link>

            <p className="mt-7 text-xs font-bold uppercase tracking-widest text-blue-200">
              SERVICEHUB BOOKING
            </p>

            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Schedule Your Service
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Choose a service, select your preferred professional,
              and reserve a convenient time for your appointment.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-sm font-medium text-blue-100">
              <span>✓ Simple booking</span>
              <span>✓ Flexible scheduling</span>
              <span>✓ Trusted professionals</span>
            </div>
          </div>
        </div>

        {/* Booking Layout */}
        <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1fr_0.75fr]">

          {/* Booking Form */}
          <form
            onSubmit={handleBooking}
            className="rounded-2xl border border-border-soft bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-7">
              <h2 className="text-xl font-bold text-text-main">
                Booking Details
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Complete the details below to reserve your service.
              </p>
            </div>

            {/* Service */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-text-main">
                1. Select Service *
              </label>

              <select
                value={selectedService}
                onChange={(e) => {
                  setSelectedService(e.target.value);
                  setSelectedProvider("");
                  setSelectedAvailability("");
                  setAvailability([]);
                  setError("");
                }}
                required
                className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Choose a service</option>

                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Provider */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-text-main">
                2. Select Provider *
              </label>

              <select
                value={selectedProvider}
                onChange={(e) => {
                  setSelectedProvider(e.target.value);
                  setSelectedAvailability("");
                  setError("");
                }}
                disabled={!selectedService}
                required
                className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-slate-50"
              >
                <option value="">Choose a provider</option>

                {filteredProviders.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.username} - {provider.experience_years} years experience
                  </option>
                ))}
              </select>

              {selectedService && filteredProviders.length === 0 && (
                <p className="mt-2 text-xs text-amber-700">
                  No available providers currently offer this service.
                </p>
              )}
            </div>

            {/* Availability */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-text-main">
                3. Select Available Time *
              </label>

              <select
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                disabled={!selectedProvider || loadingSlots}
                required
                className="w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-slate-50"
              >
                <option value="">
                  {loadingSlots
                    ? "Loading available times..."
                    : "Choose an available time"}
                </option>

                {availability.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {formatDate(slot.date)} | {slot.start_time} - {slot.end_time}
                  </option>
                ))}
              </select>

              {selectedProvider &&
                !loadingSlots &&
                availability.length === 0 && (
                  <p className="mt-2 text-xs text-amber-700">
                    No available time slots for this provider.
                  </p>
                )}
            </div>

            {/* Address */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-text-main">
                4. Service Address *
              </label>

              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full address"
                required
                className="w-full rounded-xl border border-border-soft px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Notes */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-text-main">
                Additional Notes
              </label>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe what you need help with..."
                rows={4}
                className="w-full resize-none rounded-xl border border-border-soft px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 whitespace-pre-line rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
                {success}
                <p className="mt-1 text-xs font-normal">
                  Redirecting you to your dashboard...
                </p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || loadingSlots}
              className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Creating Booking..." : "Confirm Booking →"}
            </button>

            <p className="mt-4 text-center text-xs text-text-muted">
              You can track your booking from your customer dashboard.
            </p>
          </form>

          {/* Booking Summary */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-border-soft bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-xl">
                  📋
                </div>

                <div>
                  <h2 className="font-bold text-text-main">
                    Booking Summary
                  </h2>
                  <p className="text-xs text-text-muted">
                    Review your selection
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Selected Service
                  </p>
                  <p className="mt-1 font-semibold text-text-main">
                    {currentService?.name || "Not selected"}
                  </p>
                </div>

                <div className="border-t border-border-soft pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Service Price
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-primary">
                    {currentService
                      ? `NPR ${currentService.price}`
                      : "—"}
                  </p>
                </div>

                <div className="border-t border-border-soft pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Selected Provider
                  </p>
                  <p className="mt-1 font-semibold text-text-main">
                    {filteredProviders.find(
                      (provider) => String(provider.id) === selectedProvider
                    )?.username || "Not selected"}
                  </p>
                </div>

                <div className="border-t border-border-soft pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Appointment
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text-main">
                    {availability.find(
                      (slot) => String(slot.id) === selectedAvailability
                    )
                      ? formatDate(
                          availability.find(
                            (slot) => String(slot.id) === selectedAvailability
                          ).date
                        )
                      : "Not selected"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💡</span>
                <h3 className="font-bold text-primary-dark">
                  Before You Book
                </h3>
              </div>

              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                <li>• Double-check your service address.</li>
                <li>• Choose a time that works for you.</li>
                <li>• Add notes to explain your requirements.</li>
                <li>• Track booking updates from your dashboard.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
