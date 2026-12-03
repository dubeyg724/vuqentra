import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminInbox } from "@/components/admin/admin-inbox";
import {
  getAnalyticsData,
  getInitialInquiriesData,
} from "@/lib/admin/dashboard-data";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSession,
} from "@/lib/admin/session";

export const instant = false;

export const metadata: Metadata = {
  title: "Studio Dashboard | Vuqentra Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const session = verifyAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  if (!session) {
    redirect("/admin/login");
  }

  const [initialInquiries, initialAnalytics] = await Promise.all([
    getInitialInquiriesData().catch(() => null),
    getAnalyticsData({ range: "30d", page: 1, pageSize: 25 }).catch(() => null),
  ]);

  return (
    <AdminInbox
      currentUser={session}
      initialInquiries={initialInquiries}
      initialAnalytics={initialAnalytics}
    />
  );
}
