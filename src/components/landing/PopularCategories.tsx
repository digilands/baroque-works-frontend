import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { SolarPanel01Icon } from "@hugeicons/core-free-icons";

const categories = [
  {
    title: "Plumbing",
    description: "Leaks, pipes and drainage",
    image: "/plumbing.jpg",
    imageAlt: "Plumbing work",
  },
  {
    title: "Electrical",
    description: "Wiring, fittings and faults",
    image: "/electrical-work.jpg",
    imageAlt: "Electrical work",
  },
  {
    title: "Solar installation",
    description: "Panels, inverters and batteries",
    image: null,
    imageAlt: "",
  },
  {
    title: "Construction",
    description: "Building and renovation",
    image: "/roof-fixing.jpg",
    imageAlt: "Roof construction work",
  },
  {
    title: "Cleaning",
    description: "Homes and post-construction",
    image: "/bathroom-cleaning.jpg",
    imageAlt: "Home cleaning",
  },
  {
    title: "Carpentry",
    description: "Furniture, doors and fittings",
    image: "/carpentry.jpg",
    imageAlt: "Carpentry work",
  },
];

export default function PopularCategories() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="services-heading"
          className="mb-8 text-2xl font-bold text-text sm:text-3xl"
        >
          What do you need done?
        </h2>
        <ul className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <li key={category.title}>
              <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-[#F0EEE8]">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#F0EEE8] via-[#F5F2EA] to-[#E9E4D9]"
                  >
                    <HugeiconsIcon
                      icon={SolarPanel01Icon}
                      size={56}
                      className="text-gold"
                    />
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-text">{category.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-text3">
                {category.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
