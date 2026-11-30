import { redirect } from "next/navigation";
import { isAdminAuthConfigured } from "@/lib/auth/config";
import { publicAsset } from "@/lib/base-path";
import { getSession } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "管理员登录｜KanScope",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");
  const configured = isAdminAuthConfigured();

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={publicAsset("/brand/KanScope-logo.svg")} width={375} height={293} alt="KanScope" />
          <div>
            <h1>管理后台登录</h1>
            <p className="hint">仅供站点管理员。本期不发送邮件，也不使用第三方登录。</p>
          </div>
        </div>
        <LoginForm configured={configured} />
      </div>
    </div>
  );
}
