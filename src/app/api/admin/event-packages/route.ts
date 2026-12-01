import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireApiRole } from "@/lib/authz";
import {
  EVENT_PACKAGES_CACHE_TAG,
  fetchEventPackagesConfig,
  sanitizeEventPackagesConfig,
} from "@/lib/event-packages";

export async function GET() {
  const { user, response } = await requireApiRole(["ADMIN", "MENU_MANAGER"]);
  if (response || !user) return response;

  try {
    const config = await fetchEventPackagesConfig();
    return NextResponse.json({ config });
  } catch (error) {
    console.error("Failed to fetch event packages config:", error);
    return NextResponse.json(
      { error: "Failed to retrieve event package configuration" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const { user, response } = await requireApiRole(["ADMIN", "MENU_MANAGER"]);
  if (response || !user) return response;

  try {
    const body = await req.json();
    const normalized = sanitizeEventPackagesConfig(body);
    const configJson = JSON.stringify(normalized);

    await prisma.eventPackageConfig.upsert({
      where: { id: "singleton" },
      update: { configJson },
      create: { id: "singleton", configJson },
    });

    revalidateTag(EVENT_PACKAGES_CACHE_TAG);
    revalidatePath("/events");

    return NextResponse.json({
      success: true,
      config: normalized,
    });
  } catch (error) {
    console.error("Failed to update event packages config:", error);
    return NextResponse.json(
      {
        error:
          "Failed to save event packages. Ensure database migration 0003_event_packages.sql has been applied.",
      },
      { status: 500 }
    );
  }
}
