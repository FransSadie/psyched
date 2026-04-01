"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

const viewLabels: Array<{ match: RegExp; label: string }> = [
  { match: /^\/dashboard/, label: "Dashboard" },
  { match: /^\/journal\/new/, label: "New Entry" },
  { match: /^\/history/, label: "History" },
  { match: /^\/settings/, label: "Settings" },
  { match: /^\/entries\/[^/]+/, label: "Entry Review" },
];

export function AppShell({
  email,
  children,
}: Readonly<{
  email?: string;
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const currentView = viewLabels.find((item) => item.match.test(pathname))?.label ?? "Workspace";

  return (
    <div className="mx-auto flex min-h-screen max-w-[1440px] gap-7 p-5 lg:gap-8 lg:p-7">
      <Sidebar pathname={pathname} />
      <main className="flex-1 space-y-7 lg:space-y-8">
        <Topbar email={email} currentView={currentView} />
        {children}
      </main>
    </div>
  );
}
