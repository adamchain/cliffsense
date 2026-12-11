import { redirect } from "next/navigation";

/** Public sign-up is closed. New people start with the beta interest form and sign the agreement only when invited. */
export default function SignUpPage() {
  redirect("/priority-access");
}
