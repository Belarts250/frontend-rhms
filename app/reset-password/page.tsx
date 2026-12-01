import { PasswordTokenForm } from "@/components/password-token-form";

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return <PasswordTokenForm token={token} purpose="reset" />;
}
