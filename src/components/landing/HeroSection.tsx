import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-black px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Find trusted hands for
            <br className="hidden sm:block" /> your home.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            HandyMan connects you with artisans and material vendors.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/waitlist"
              className="inline-flex min-h-13 items-center justify-center rounded-lg bg-gold px-6 py-3 font-semibold text-[#1F1B14] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              I need work done
            </Link>
            <Link
              href="/waitlist"
              className="inline-flex min-h-13 items-center justify-center rounded-lg border border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              I want to get jobs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
