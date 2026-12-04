import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { continueDestination } from "@/lib/auth/continue-destination";

export default async function JoinPage() {
  const session = await auth();
  if (session?.user) redirect(continueDestination(session.user).href);
  redirect("/priority-access");
}
