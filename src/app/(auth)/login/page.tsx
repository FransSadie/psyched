import Image from "next/image";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { getSessionUser } from "@/lib/auth/session";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  return (
    <div className="mx-auto grid min-h-screen max-w-[1440px] gap-6 p-4 lg:grid-cols-[1.1fr_0.9fr] lg:p-6">
      <div className="glass-card relative overflow-hidden rounded-[36px] border p-8 lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(158,105,72,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(54,95,81,0.14),transparent_35%)]" />
        <div className="relative">
          <Image src="/logo-mark.svg" alt="PSYCHED" width={72} height={72} />
          <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Mental performance coach</p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-serif)] text-6xl leading-[0.94] lg:text-8xl">
            Daily journaling with structure, not fluff.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[color:var(--muted)]">
            Turn emotional noise into a clear read on what is happening, what it likely means, and what you should do today.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <AuthForm />
      </div>
    </div>
  );
}
