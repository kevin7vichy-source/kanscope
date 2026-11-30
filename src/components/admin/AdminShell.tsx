import Link from "next/link";
import { publicAsset } from "@/lib/base-path";
import { logoutAction } from "@/lib/admin/actions";

const links = [
  { href: "/admin", label: "总览" },
  { href: "/admin/inbox", label: "留资与预约" },
  { href: "/admin/copy", label: "文案" },
  { href: "/admin/settings", label: "站点配置" },
  { href: "/admin/media", label: "媒体库" },
  { href: "/admin/centres", label: "中心" },
  { href: "/admin/faq", label: "常见问题" },
  { href: "/admin/insights", label: "指南" },
  { href: "/admin/audit", label: "操作日志" },
];

export function AdminShell({
  path,
  username,
  title,
  lead,
  children,
}: {
  path: string;
  username: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="admin-shell admin-body">
      <aside className="admin-side">
        <Link className="brand" href="/admin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={publicAsset("/brand/KanScope-logo-white.png")} width={375} height={293} alt="KanScope" />
          <span>管理后台</span>
        </Link>
        <nav>
          {links.map((link) => {
            const current = link.href === "/admin" ? path === "/admin" : path === link.href || path.startsWith(`${link.href}/`);
            return (
              <Link key={link.href} href={link.href} className={current ? "is-current" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="side-foot">
          <div>{username}</div>
          <form action={logoutAction}>
            <button className="admin-btn admin-btn-ghost" type="submit" style={{ color: "#141925" }}>
              退出
            </button>
          </form>
        </div>
      </aside>
      <div className="admin-main">
        <h1>{title}</h1>
        {lead ? <p className="admin-lead">{lead}</p> : null}
        {children}
      </div>
    </div>
  );
}
