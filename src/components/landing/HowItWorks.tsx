const steps = [
  {
    title: "Describe the job",
    description: "Say what needs doing and where.",
  },
  {
    title: "Choose an artisan",
    description: "Compare vetted providers.",
  },
  {
    title: "Pay into escrow",
    description: "Money is released when you confirm the work.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 bg-[#F4F3EF] px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="how-it-works-heading"
          className="mb-8 text-2xl font-bold text-text sm:text-3xl"
        >
          How it will work
        </h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <h3 className="font-semibold text-text">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-gray-text3">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
