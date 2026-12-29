
import Link from "next/link";
import { getServices } from "../lib/api";
import ServiceCard from "../components/ServiceCard";

export default async function HomePage() {
  let services = [];
  let error = false;

  try {
    services = await getServices();
  } catch {
    error = true;
  }

  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-50 px-6 py-20 md:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100 opacity-60 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-indigo-100 opacity-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Your home, our priority
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Reliable home services,
              <span className="text-blue-600"> made simple.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Find skilled professionals for plumbing, electrical work,
              cleaning and more. Book your next home service with ease.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore Services →
              </Link>

              <Link
                href="/register"
                className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50"
              >
                Create Account
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-slate-200 pt-7">
              <div>
                <p className="text-xl font-bold text-slate-900">Easy</p>
                <p className="mt-1 text-sm text-slate-500">Booking process</p>
              </div>

              <div>
                <p className="text-xl font-bold text-slate-900">Skilled</p>
                <p className="mt-1 text-sm text-slate-500">Professionals</p>
              </div>

              <div>
                <p className="text-xl font-bold text-slate-900">Simple</p>
                <p className="mt-1 text-sm text-slate-500">Experience</p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative">
            <div className="rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-5 shadow-2xl shadow-blue-200 md:p-8">
              <div className="rounded-2xl bg-white p-7 shadow-xl md:p-9">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-blue-600">
                      SERVICEHUB
                    </p>
                    <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
                      Everything your home needs.
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    🏠
                  </div>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Find the right professional for your next home project.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    ["🔧", "Plumbing"],
                    ["⚡", "Electrical"],
                    ["🧹", "Cleaning"],
                    ["🎨", "Painting"],
                  ].map(([icon, name]) => (
                    <div
                      key={name}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50"
                    >
                      <span className="text-3xl">{icon}</span>
                      <p className="mt-3 font-bold text-slate-800">
                        {name}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href="/services"
                  className="mt-6 block rounded-xl bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
                >
                  Browse All Services
                </Link>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
              <p className="text-sm font-bold text-slate-900">
                Book with confidence
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Choose your preferred time slot
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600">
                WHAT WE OFFER
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                Services for every home
              </h2>

              <p className="mt-3 text-slate-500">
                Explore the services available on ServiceHub.
              </p>
            </div>

            <Link
              href="/services"
              className="font-bold text-blue-600 transition hover:text-blue-800"
            >
              View all services →
            </Link>
          </div>

          {error ? (
            <p className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-slate-600">
              Could not load services. Please make sure the Django backend is running.
            </p>
          ) : services.length === 0 ? (
            <p className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
              No services are available at the moment.
            </p>
          ) : (
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {services.slice(0, 4).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-slate-50 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-widest text-blue-600">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              How ServiceHub works
            </h2>

            <p className="mt-4 text-slate-500">
              Getting your home services has never been easier.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {[
              {
                number: "01",
                icon: "🔍",
                title: "Choose a Service",
                description:
                  "Browse available services and find exactly what your home needs.",
              },
              {
                number: "02",
                icon: "📅",
                title: "Book a Provider",
                description:
                  "Select a professional and choose a convenient available time slot.",
              },
              {
                number: "03",
                icon: "🏡",
                title: "Get It Done",
                description:
                  "Track your booking and receive your requested home service.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition group-hover:bg-blue-100">
                    {step.icon}
                  </span>

                  <span className="text-4xl font-extrabold text-blue-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-16 text-center shadow-xl shadow-blue-100 md:px-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[30px] border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[30px] border-white/10" />

          <div className="relative">
            <p className="text-sm font-bold tracking-widest text-blue-200">
              GET STARTED TODAY
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
              Ready to make your home care easier?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
              Create your account and explore the services available on ServiceHub.
            </p>

            <Link
              href="/register"
              className="mt-9 inline-block rounded-xl bg-white px-8 py-3.5 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Get Started →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
