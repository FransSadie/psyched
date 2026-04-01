import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { getAuthenticatedUser } from "@/lib/db/queries";

export default async function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");

  return <AppShell email={user.email}>{children}</AppShell>;
}
