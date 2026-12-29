
import { getServices, getPublicReviews } from "../../lib/api";
import ServiceCard from "../../components/ServiceCard";

export default async function ServicesPage() {
  let services = [];
  let reviews = [];
  let error = false;

  try {
    services = await getServices();
  } catch {
    error = true;
  }

  // Reviews are optional: services should still display if reviews fail.
  if (!error) {
    try {
      reviews = await getPublicReviews();
    } catch {
      reviews = [];
    }
  }

  return (
    <main className="min-h-screen bg-light-green px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary px-6 py-14 text-center text-white shadow-lg sm:px-12 sm:py-20">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest text-blue-100">
              SERVICEHUB MARKETPLACE
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Explore Our Services
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              Find trusted professionals for your home. Browse our
              available services and book the help you need.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium text-blue-100">
              <span className="flex items-center gap-2">
                <span className="text-lg">✓</span> Easy Booking
              </span>
              <span className="flex items-center gap-2">
                <span className="text-lg">✓</span> Professional Providers
              </span>
              <span className="flex items-center gap-2">
                <span className="text-lg">✓</span> Convenient Scheduling
              </span>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="mt-14">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">
                Browse Categories
              </p>

              <h2 className="mt-2 text-2xl font-bold text-text-main sm:text-3xl">
                Available Services
              </h2>

              <p className="mt-2 text-sm text-text-muted">
                Choose a service to find the right professional.
              </p>
            </div>

            {!error && (
              <span className="inline-flex w-fit rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
                {services.length} Service{services.length !== 1 ? "s" : ""} Available
              </span>
            )}
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-100 bg-white px-6 py-14 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl">
                ⚠️
              </div>

              <h3 className="mt-4 text-lg font-bold text-text-main">
                Unable to load services
              </h3>

              <p className="mt-2 text-sm text-text-muted">
                Please check your backend connection and try again.
              </p>
            </div>
          ) : services.length === 0 ? (
            <div className="rounded-2xl border border-border-soft bg-white px-6 py-14 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-3xl">
                🛠️
              </div>

              <h3 className="mt-4 text-lg font-bold text-text-main">
                No services available yet
              </h3>

              <p className="mt-2 text-sm text-text-muted">
                Please check back later for available services.
              </p>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  reviews={reviews}
                />
              ))}
            </div>
          )}
        </section>

        {/* BOTTOM CTA */}
        {!error && services.length > 0 && (
          <section className="mt-16 rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-sm sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-2xl">
              🏡
            </div>

            <h2 className="mt-5 text-2xl font-bold text-text-main">
              Your home deserves the best care.
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-text-muted">
              Explore our services, choose what you need, and book a
              professional at a convenient time.
            </p>
          </section>
        )}

      </div>
    </main>
  );
}
