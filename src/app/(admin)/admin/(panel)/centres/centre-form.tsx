"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveCentreAction } from "@/lib/admin/actions";

type Initial = {
  id?: number;
  slug?: string;
  contentSet?: "test" | "official";
  published?: boolean;
  sort?: number;
  nameZhHk?: string;
  nameSc?: string;
  nameEn?: string;
  areaZhHk?: string;
  areaSc?: string;
  areaEn?: string;
  addressZhHk?: string;
  addressSc?: string;
  addressEn?: string;
  summaryZhHk?: string;
  summarySc?: string;
  summaryEn?: string;
  offers?: string;
  rooms?: string;
  images?: string;
};

export function CentreForm({ initial = {} }: { initial?: Initial }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function action(formData: FormData) {
    setError(null);
    const result = await saveCentreAction(formData);
    if (result?.error) {
      setError(result.error);
      return;
    }
    if (result?.id) router.push(`/admin/centres/${result.id}`);
    router.refresh();
  }

  return (
    <form action={action} className="admin-card">
      {error ? <p className="admin-error">{error}</p> : null}
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}
      <div className="admin-grid-3">
        <div className="admin-field">
          <label htmlFor="slug">路径别名（slug）</label>
          <input id="slug" name="slug" required defaultValue={initial.slug ?? ""} placeholder="island-demo" />
        </div>
        <div className="admin-field">
          <label htmlFor="contentSet">内容套</label>
          <select id="contentSet" name="contentSet" defaultValue={initial.contentSet ?? "test"}>
            <option value="test">测试</option>
            <option value="official">正式</option>
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="sort">排序</label>
          <input id="sort" name="sort" type="number" defaultValue={initial.sort ?? 0} />
        </div>
      </div>
      <label className="admin-muted">
        <input type="checkbox" name="published" defaultChecked={initial.published ?? true} /> 已发布
      </label>
      <div className="admin-grid-3" style={{ marginTop: 16 }}>
        <Field id="nameZhHk" label="名称（繁）" defaultValue={initial.nameZhHk} />
        <Field id="nameSc" label="名称（简）" defaultValue={initial.nameSc} />
        <Field id="nameEn" label="名称（英）" defaultValue={initial.nameEn} />
        <Field id="areaZhHk" label="地区（繁）" defaultValue={initial.areaZhHk} />
        <Field id="areaSc" label="地区（简）" defaultValue={initial.areaSc} />
        <Field id="areaEn" label="地区（英）" defaultValue={initial.areaEn} />
      </div>
      <Area id="addressZhHk" label="地址（繁）" defaultValue={initial.addressZhHk} />
      <Area id="addressSc" label="地址（简）" defaultValue={initial.addressSc} />
      <Area id="addressEn" label="地址（英）" defaultValue={initial.addressEn} />
      <Area id="summaryZhHk" label="简介（繁）" defaultValue={initial.summaryZhHk} />
      <Area id="summarySc" label="简介（简）" defaultValue={initial.summarySc} />
      <Area id="summaryEn" label="简介（英）" defaultValue={initial.summaryEn} />
      <Area id="images" label="图片路径 JSON 数组（可用 /test-media/... 或 /media/编号）" defaultValue={initial.images ?? "[]"} rows={4} />
      <Area id="offers" label="配套 JSON（[{zh-HK, sc, en}, ...]）" defaultValue={initial.offers ?? "[]"} rows={6} />
      <Area id="rooms" label="房型 JSON（[{name, detail, image}, ...]）" defaultValue={initial.rooms ?? "[]"} rows={8} />
      <button className="admin-btn" type="submit">
        保存
      </button>
    </form>
  );
}

function Field({ id, label, defaultValue }: { id: string; label: string; defaultValue?: string }) {
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} defaultValue={defaultValue ?? ""} />
    </div>
  );
}

function Area({
  id,
  label,
  defaultValue,
  rows = 2,
}: {
  id: string;
  label: string;
  defaultValue?: string;
  rows?: number;
}) {
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} name={id} defaultValue={defaultValue ?? ""} rows={rows} />
    </div>
  );
}
