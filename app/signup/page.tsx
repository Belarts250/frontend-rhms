import { redirect } from "next/navigation";

export default function SignupPage() {
  // Accounts are created only through an administrator invitation. Keeping this
  // legacy address as a redirect avoids presenting a misleading public sign-up
  // path to students, mentors, or evaluators.
  redirect("/login");
}
