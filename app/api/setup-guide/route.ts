import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { loadSetupGuide } from "@/lib/setup/load-guide";
import { setupGuideRemaining } from "@/lib/setup/guide";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await loadSetupGuide(session.user.id);
  return NextResponse.json({ items, remaining: setupGuideRemaining(items) });
}
