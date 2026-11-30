import type { ReactNode } from "react";
import { requireSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  await requireSession();
  return children;
}
