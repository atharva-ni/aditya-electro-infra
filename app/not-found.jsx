import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="border-b border-rule py-24 lg:py-32">
      <div className="mx-auto max-w-[1340px] px-5 lg:px-8">
        <span className="mono t-index text-primary-600">404</span>
        <h1 className="t-h2 mt-4 max-w-[18ch]">That page is not here.</h1>
        <p className="t-body mt-6 max-w-[54ch]">
          The link may be out of date, or the page may have moved. Projects and About
          are the usual starting points.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/projects" className="btn btn-quiet">
            View our projects
          </Link>
        </div>
      </div>
    </section>
  );
}
