
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border-soft bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-primary-dark"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-lg text-white shadow-sm">
                S
              </span>
              Service<span className="text-primary">Hub</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-text-muted">
              Find trusted professionals for your everyday home service needs.
              Making quality services easier to discover and book.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-text-main">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3 text-sm text-text-muted">
              <Link href="/" className="w-fit hover:text-primary">
                Home
              </Link>
              <Link href="/services" className="w-fit hover:text-primary">
                Explore Services
              </Link>
              <Link href="/login" className="w-fit hover:text-primary">
                Login
              </Link>
              <Link href="/register" className="w-fit hover:text-primary">
                Create Account
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-text-main">
              Contact
            </h3>

            <div className="mt-4 space-y-3 text-sm text-text-muted">
              <p className="flex items-start gap-3">
                <span className="mt-0.5 text-primary">●</span>
                Imadol, Lalitpur, Nepal
              </p>

              <p className="flex items-start gap-3">
                <span className="mt-0.5 text-primary">●</span>
                ServiceHub Customer Support
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border-soft pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} ServiceHub. All rights reserved.
          </p>

          <p className="text-xs font-medium text-text-muted">
            Built to make everyday services simpler.
          </p>
        </div>
      </div>
    </footer>
  );
}
