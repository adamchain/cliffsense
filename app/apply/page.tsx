import { redirect } from "next/navigation";

/** Public registration is the Priority Access List, not an account or a paid subscription. */
export default function ApplyPage() {
  redirect("/priority-access");
}
