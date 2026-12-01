import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import Waitlist from "@/lib/db/models/Waitlist";
import { enforceRateLimit } from "@/lib/security/rate-limit";

export async function POST(req: Request) {
  const limited = enforceRateLimit(req, "priority-unsubscribe", 10, 15 * 60 * 1000);
  if (limited) return limited;

  const body = (await req.json().catch(() => ({}))) as { token?: unknown };
  const token = typeof body.token === "string" ? body.token.trim() : "";
  if (!/^[a-f0-9]{48}$/.test(token)) {
    return NextResponse.json({ error: "This unsubscribe link is not valid." }, { status: 400 });
  }

  await connectDB();
  const updated = await Waitlist.findOneAndUpdate(
    { unsubscribeToken: token },
    { marketingOptIn: false, unsubscribedAt: new Date() },
  );
  if (!updated) {
    return NextResponse.json({ error: "This unsubscribe link is not valid." }, { status: 404 });
  }
  return NextResponse.json({
    ok: true,
    acknowledgment:
      "Optional marketing is off. You will still receive Priority Access messages about subscription availability. To delete the registration, email frank@bene-watch.com.",
  });
}
