import { redirect } from "next/navigation";
import { requireAnyRole } from "@/lib/authz";
import { fetchEventPackagesConfig } from "@/lib/event-packages";
import { EventPackagesAdminClient } from "./EventPackagesAdminClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminEventPackagesPage() {
  const user = await requireAnyRole(["ADMIN", "MENU_MANAGER"]);
  if (!user) redirect("/admin/login");

  const config = await fetchEventPackagesConfig();

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
      <EventPackagesAdminClient initialConfig={config} />
    </div>
  );
}
