import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { continueDestination } from "@/lib/auth/continue-destination";
import { JoinForm } from "./join-form";

export const metadata = { title: "Beta agreement · Bene-Watch" };

export default async function JoinPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect(continueDestination(session.user).href);
  }
  const { email } = await searchParams;
  return <JoinForm initialEmail={email ?? ""} />;
}
