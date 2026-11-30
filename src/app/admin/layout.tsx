import type { ReactNode } from "react";
import "@/styles/admin.css";

export const metadata = {
  title: { default: "KanScope 管理后台", template: "%s｜KanScope 管理后台" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return children;
}
