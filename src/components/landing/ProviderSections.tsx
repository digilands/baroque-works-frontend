import Link from "next/link";

const vendorEmail =
  "mailto:Handyman.byimperium@gmail.com?subject=Material%20vendor%20enquiry";

export default function ProviderSections() {
  return (
    <section
      id="for-providers"
      aria-label="For artisans and material vendors"
      className="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
        <article className="rounded-2xl bg-[#FBF0D9] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-text sm:text-2xl">
            For artisans
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-text">
            Get found for jobs and build a record from each one you finish.
          </p>
          <Link
            href="/waitlist"
            className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#6B4A0F] underline underline-offset-4 hover:text-text"
          >
            Join as an artisan
          </Link>
        </article>

        <article className="rounded-2xl bg-[#F0EEE8] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-text sm:text-2xl">
            For material vendors
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-text">
            List your materials where artisans are pricing and planning jobs.
          </p>
          <a
            href={vendorEmail}
            className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#6B4A0F] underline underline-offset-4 hover:text-text"
          >
            Contact us about listing materials
          </a>
        </article>
      </div>
    </section>
  );
}
