"use client";

import { useState } from "react";
import { uploadMediaAction } from "@/lib/admin/actions";

export function MediaUploadForm() {
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  async function action(formData: FormData) {
    setError(null);
    setOk(false);
    const result = await uploadMediaAction(formData);
    if (result?.error) setError(result.error);
    else {
      setOk(true);
      (document.getElementById("media-upload") as HTMLFormElement | null)?.reset();
    }
  }

  return (
    <form id="media-upload" action={action}>
      {error ? <p className="admin-error">{error}</p> : null}
      {ok ? <p className="admin-ok">已上传。</p> : null}
      <div className="admin-field">
        <label htmlFor="file">图片文件</label>
        <input id="file" name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required />
      </div>
      <div className="admin-grid-3">
        <div className="admin-field">
          <label htmlFor="alt">说明文字（alt）</label>
          <input id="alt" name="alt" type="text" />
        </div>
        <div className="admin-field">
          <label htmlFor="caption">图说</label>
          <input id="caption" name="caption" type="text" />
        </div>
        <div className="admin-field">
          <label htmlFor="purpose">用途</label>
          <input id="purpose" name="purpose" type="text" placeholder="例如：中心封面" />
        </div>
      </div>
      <button className="admin-btn" type="submit">
        上传
      </button>
    </form>
  );
}
