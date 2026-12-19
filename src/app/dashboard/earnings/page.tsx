import DashboardPlaceholderPage from "../placeholder";
import { redirect } from "next/navigation";
import { requireSessionUser } from "@/lib/server/session-guard";

export default async function EarningsPage() {
  const user = await requireSessionUser("/dashboard/earnings");
  if (user.role === "client") redirect("/dashboard/spending");

  return (
    <DashboardPlaceholderPage
      title="Earnings"
      description="Payouts, totals, and trends will live here once the earnings API ships."
    />
  );
}
