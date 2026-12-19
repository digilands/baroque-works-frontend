import Link from "next/link";
import { ArrowUpRight, Check, Clock3, Droplets, House, Sparkles, Zap } from "lucide-react";
import { redirect } from "next/navigation";
import { requireSessionUser } from "@/lib/server/session-guard";

export const dynamic = "force-dynamic";

const activity = [
  {
    title: "A proper kitchen reset",
    detail: "Adaeze N. · 10 Dec",
    amount: "₦36,500",
    category: "Cleaning",
    icon: Sparkles,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "The tap finally stopped dripping",
    detail: "Chuka O. · 6 Dec",
    amount: "₦28,000",
    category: "Plumbing",
    icon: Droplets,
    color: "bg-sky-50 text-sky-700",
  },
  {
    title: "A brighter hallway",
    detail: "Tunde A. · 2 Dec",
    amount: "₦22,000",
    category: "Electrical",
    icon: Zap,
    color: "bg-violet-50 text-violet-700",
  },
];

const categories = [
  { name: "Cleaning", total: "₦36,500", width: "42%", color: "bg-amber-400" },
  { name: "Plumbing", total: "₦28,000", width: "32%", color: "bg-sky-500" },
  { name: "Electrical", total: "₦22,000", width: "26%", color: "bg-violet-500" },
];

export default async function SpendingPage() {
  const user = await requireSessionUser("/dashboard/spending");
  if (user.role !== "client") redirect("/dashboard");

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      <section className="relative overflow-hidden rounded-[2rem] bg-[#20251f] px-6 py-8 text-white shadow-sm sm:px-9 sm:py-10">
        <div aria-hidden="true" className="absolute -right-10 -top-24 h-72 w-72 rounded-full border-[36px] border-white/[0.04]" />
        <div aria-hidden="true" className="absolute -right-1 bottom-[-8rem] h-64 w-64 rounded-full border border-[#d8bd82]/20" />
        <div className="relative max-w-2xl">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#f0d99f]">
              <House size={14} /> Your home, looked after
            </span>
            <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/65">
              Sample ledger
            </span>
          </div>
          <h1 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">My spending</h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/65 sm:text-base">
            A tidy view of the jobs you&apos;ve paid for, and the little fixes that made home feel better.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-x-12 gap-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Spent in December</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">₦86,500</p>
            </div>
            <div className="border-l border-white/15 pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Jobs paid</p>
              <p className="mt-2 text-2xl font-semibold">03 <span className="text-sm font-normal text-white/50">completed</span></p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.8fr)]">
        <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9a8051]">The home ledger</p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-gray-900">Recent work</h2>
            </div>
            <span className="text-xs font-medium text-gray-400">December · sample entries</span>
          </div>
          <div className="divide-y divide-gray-100">
            {activity.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="flex items-center gap-4 py-4 first:pt-1 last:pb-1">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.color}`}>
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-gray-900">{item.title}</h3>
                    <p className="mt-1 truncate text-xs text-gray-500">{item.detail}</p>
                    <span className="mt-1 inline-block rounded-full bg-gray-50 px-2 py-0.5 text-[10px] font-semibold text-gray-500">{item.category}</span>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-gray-900">{item.amount}</p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                      <Check size={12} /> Paid
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 rounded-2xl bg-[#f7f7f1] px-4 py-3 text-xs leading-5 text-gray-500">
            These sample entries are for preview only. Your real spending history will appear here when payment records are available.
          </p>
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9a8051]">A little breakdown</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-gray-900">By kind of work</h2>
            <div className="mt-6 space-y-5">
              {categories.map((category) => (
                <div key={category.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">{category.name}</span>
                    <span className="font-bold text-gray-900">{category.total}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div className={`h-full rounded-full ${category.color}`} style={{ width: category.width }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
              <Clock3 size={14} className="text-gray-400" /> Sample month · December
            </div>
          </section>

          <Link href="/dashboard/jobs/create" className="group flex items-center justify-between rounded-3xl bg-[#e9d5a7] p-5 text-[#302b20] transition-colors hover:bg-[#e2c98e]">
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#78643c]">Something needs fixing?</span>
              <span className="mt-1 block text-base font-bold">Post your next job</span>
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 transition-transform group-hover:translate-x-1">
              <ArrowUpRight size={19} />
            </span>
          </Link>
        </aside>
      </div>
    </div>
  );
}
