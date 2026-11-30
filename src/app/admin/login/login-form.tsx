"use client";

import { useState } from "react";
import { loginAction } from "@/lib/admin/actions";

export function LoginForm({ configured }: { configured: boolean }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(formData: FormData) {
    setPending(true);
    setError(null);
    try {
      const result = await loginAction(formData);
      if (result?.error) setError(result.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={onSubmit}>
      {!configured ? (
        <p className="admin-notice">
          尚未配置管理员密码。请在本机 gitignore 的环境文件中设置 ADMIN_PASSWORD_HASH（或哈希/密码文件路径）。不要在对话里发送密码。可用 <code>pnpm admin:hash</code> 从标准输入生成哈希。
        </p>
      ) : null}
      {error ? <p className="admin-error">{error}</p> : null}
      <div className="admin-field">
        <label htmlFor="username">用户名</label>
        <input id="username" name="username" type="text" autoComplete="username" defaultValue="admin" required />
      </div>
      <div className="admin-field">
        <label htmlFor="password">密码</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <button className="admin-btn" type="submit" disabled={!configured || pending}>
        {pending ? "正在登录…" : "登录"}
      </button>
    </form>
  );
}
