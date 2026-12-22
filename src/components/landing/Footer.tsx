const CONTACT_EMAIL = "Handyman.byimperium@gmail.com";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E2DA] bg-white px-5 py-7 sm:px-8 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-gray-text3 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 HandyMan Professional Services, a project of Imperium</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="underline underline-offset-4 hover:text-text"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  );
}
