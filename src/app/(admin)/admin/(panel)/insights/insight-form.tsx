"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveInsightAction } from "@/lib/admin/actions";

type Initial = {
  id?: number;
  slug?: string;
  contentSet?: "test" | "official";
  published?: boolean;
  sort?: number;
  publishedOn?: string | null;
  titleZhHk?: string;
  titleSc?: string;
  titleEn?: string;
  summaryZhHk?: string;
  summarySc?: string;
  summaryEn?: string;
  body?: string;
  image?: string;
};

export function InsightForm({ initial = {} }: { initial?: Initial }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function action(formData: FormData) {
    setError(null);
    const result = await saveInsightAction(formData);
    if (result?.error) setError(result.error);
    else if (result?.id) {
      router.push(`/admin/insights/${result.id}`);
      router.refresh();
    }
  }

  return (
    <form action={action} className="admin-card">
      {error ? <p className="admin-error">{error}</p> : null}
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}
      <div className="admin-grid-3">
        <div className="admin-field">
          <label htmlFor="slug">路径别名（slug）</label>
          <input id="slug" name="slug" required defaultValue={initial.slug ?? ""} />
        </div>
        <div className="admin-field">
          <label htmlFor="contentSet">内容套</label>
          <select id="contentSet" name="contentSet" defaultValue={initial.contentSet ?? "test"}>
            <option value="test">测试</option>
            <option value="official">正式</option>
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="publishedOn">测试刊出日期</label>
          <input id="publishedOn" name="publishedOn" type="date" defaultValue={initial.publishedOn ?? ""} />
        </div>
        <div className="admin-field">
          <label htmlFor="sort">排序</label>
          <input id="sort" name="sort" type="number" defaultValue={initial.sort ?? 0} />
        </div>
        <div className="admin-field">
          <label htmlFor="image">图片路径</label>
          <input id="image" name="image" defaultValue={initial.image ?? ""} placeholder="/test-media/documents.jpg 或 /media/1" />
        </div>
      </div>
      <label className="admin-muted">
        <input type="checkbox" name="published" defaultChecked={initial.published ?? true} /> 已发布
      </label>
      <div className="admin-grid-3" style={{ marginTop: 16 }}>
        <Area id="titleZhHk" label="标题（繁）" defaultValue={initial.titleZhHk} />
        <Area id="titleSc" label="标题（简）" defaultValue={initial.titleSc} />
        <Area id="titleEn" label="标题（英）" defaultValue={initial.titleEn} />
        <Area id="summaryZhHk" label="摘要（繁）" defaultValue={initial.summaryZhHk} rows={4} />
        <Area id="summarySc" label="摘要（简）" defaultValue={initial.summarySc} rows={4} />
        <Area id="summaryEn" label="摘要（英）" defaultValue={initial.summaryEn} rows={4} />
      </div>
      <Area id="body" label="正文 JSON（[{zh-HK, sc, en}, ...]）" defaultValue={initial.body ?? "[]"} rows={10} />
      <button className="admin-btn" type="submit">
        保存
      </button>
    </form>
  );
}

function Area({ id, label, defaultValue, rows = 2 }: { id: string; label: string; defaultValue?: string; rows?: number }) {
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} name={id} defaultValue={defaultValue ?? ""} rows={rows} />
    </div>
  );
}
