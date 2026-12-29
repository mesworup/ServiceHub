
import Link from "next/link";

export default function ServiceCard({ service, reviews = [] }) {
  const serviceReviews = reviews.filter(
    (review) => Number(review.service) === Number(service.id)
  );

  const reviewCount = serviceReviews.length;

  const averageRating =
    reviewCount > 0
      ? serviceReviews.reduce(
          (total, review) => total + review.rating,
          0
        ) / reviewCount
      : 0;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">

      {/* SERVICE IMAGE */}
      <div className="relative overflow-hidden">
        {service.image_url ? (
          <img
            src={service.image_url}
            alt={service.name}
            className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <span className="text-6xl">🏠</span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
          {service.category || "Home Service"}
        </span>
      </div>

      {/* SERVICE DETAILS */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-blue-600">
          {service.name}
        </h3>

        {/* CUSTOMER RATINGS */}
        <div className="mt-2 flex items-center gap-2">
          {reviewCount > 0 ? (
            <>
              <span className="text-sm tracking-wide text-amber-500">
                {"★".repeat(Math.round(averageRating))}
                {"☆".repeat(5 - Math.round(averageRating))}
              </span>

              <span className="text-sm font-bold text-slate-700">
                {averageRating.toFixed(1)}
              </span>

              <span className="text-xs text-slate-400">
                ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
              </span>
            </>
          ) : (
            <span className="text-xs text-slate-400">
              No reviews yet
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-3 min-h-[72px] text-sm leading-6 text-slate-500">
          {service.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Starting from
            </p>

            <p className="mt-1 text-lg font-extrabold text-slate-900">
              NPR {service.price}
            </p>
          </div>

          <Link
            href={`/bookings?service=${service.id}`}
            className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
          >
            Book Now →
          </Link>
        </div>
      </div>
    </article>
  );
}
