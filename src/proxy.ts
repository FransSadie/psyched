import type { NextRequest } from "next/server";
import { protectRoutes } from "@/lib/auth/proxy";

export async function proxy(request: NextRequest) {
  return protectRoutes(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo-mark.svg).*)"],
};
