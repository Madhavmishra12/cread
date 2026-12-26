import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center">
      <div className="text-7xl font-bold text-gold-600">404</div>
      <h1 className="mt-4 text-3xl font-bold text-navy-900">Page not found</h1>
      <p className="mt-3 text-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/" className="mt-8 rounded-md bg-navy-900 px-7 py-3.5 font-semibold text-white transition hover:bg-navy-700">Back to home</Link>
    </section>
  );
}
