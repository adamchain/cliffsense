import { redirect } from "next/navigation";

/** Public sign-up is closed. New people join through the beta agreement. */
export default function SignUpPage() {
  redirect("/priority-access");
}
