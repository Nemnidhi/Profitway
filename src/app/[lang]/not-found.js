import Link from "next/link";

// Shown inside the language layout; the text is in both languages since the segment is unknown here.
export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <h1 className="h1">Page not found · पेज नहीं मिला</h1>
      <p className="lead mt-4">This page does not exist. · यह पेज मौजूद नहीं है।</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/en" className="btn-primary">Home</Link>
        <Link href="/hi" className="btn-ghost">होम</Link>
      </div>
    </section>
  );
}
