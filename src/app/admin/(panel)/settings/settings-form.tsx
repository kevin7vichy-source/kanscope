"use client";

import { useState } from "react";
import { saveSettingsAction } from "@/lib/admin/actions";
import type { Readiness } from "@/lib/cms/types";

export type SettingsValues = {
  testMode: boolean;
  officialPricingMode: "unset" | "amounts" | "enquiry";
  siteUrl: string;
  testPhone: string;
  testEmail: string;
  testWhatsapp: string;
  testAddressZhHk: string;
  testAddressSc: string;
  testAddressEn: string;
  testHoursZhHk: string;
  testHoursSc: string;
  testHoursEn: string;
  officialPhone: string;
  officialEmail: string;
  officialWhatsapp: string;
  officialAddressZhHk: string;
  officialAddressSc: string;
  officialAddressEn: string;
  officialHoursZhHk: string;
  officialHoursEn: string;
  officialHoursSc: string;
};

export function SettingsForm({ settings, readiness }: { settings: SettingsValues; readiness: Readiness }) {
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const locked = !readiness.ready;

  async function action(formData: FormData) {
    setError(null);
    setOk(false);
    const result = await saveSettingsAction(formData);
    if (result?.error) setError(result.error);
    else setOk(true);
  }

  return (
    <form action={action}>
      {error ? <p className="admin-error">{error}</p> : null}
      {ok ? <p className="admin-ok">已保存。</p> : null}

      <div className="admin-card" id="test-toggle">
        <h2>测试 / 正式切换</h2>
        <p className="admin-muted">
          正式必填项未备齐时，系统禁止关闭测试标记，公众站会继续显示测试横幅与示例价目标记。
        </p>
        {!readiness.ready ? (
          <ul className="admin-check-list">
            {readiness.missing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="admin-ok">正式必填项已备齐，可以关闭测试标记。</p>
        )}
        <div className={`admin-field ${locked && settings.testMode ? "admin-locked" : ""}`}>
          <label htmlFor="testMode">公众站显示</label>
          <select
            id="testMode"
            name="testMode"
            defaultValue={settings.testMode ? "on" : "off"}
          >
            <option value="on">测试资料（显示测试标记）</option>
            <option value="off">正式内容（关闭测试标记）</option>
          </select>
        </div>
        {locked && settings.testMode ? (
          <p className="admin-notice">开关目前锁定在测试资料。即使选择正式内容，保存时也会被拒绝并保持测试标记。</p>
        ) : null}
      </div>

      <div className="admin-card">
        <h2>正式价目方式</h2>
        <div className="admin-field">
          <label htmlFor="officialPricingMode">正式套如何展示价目</label>
          <select id="officialPricingMode" name="officialPricingMode" defaultValue={settings.officialPricingMode}>
            <option value="unset">尚未决定（不能关闭测试标记）</option>
            <option value="amounts">展示正式金额（需填齐正式价目）</option>
            <option value="enquiry">全站询价，不展示金额</option>
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="siteUrl">站点域名（可留空，待域名另定）</label>
          <input id="siteUrl" name="siteUrl" type="url" defaultValue={settings.siteUrl} placeholder="https://" />
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h2>测试套联系方式</h2>
          <p className="admin-muted">以下为测试资料，不是正式对外信息。WhatsApp 留空时公众站不会生成聊天链接。</p>
          <Field id="testPhone" label="电话" defaultValue={settings.testPhone} />
          <Field id="testEmail" label="电邮" type="email" defaultValue={settings.testEmail} />
          <Field id="testWhatsapp" label="WhatsApp（可留空）" defaultValue={settings.testWhatsapp} />
          <Area id="testAddressZhHk" label="地址（繁体）" defaultValue={settings.testAddressZhHk} />
          <Area id="testAddressSc" label="地址（简体）" defaultValue={settings.testAddressSc} />
          <Area id="testAddressEn" label="地址（英文）" defaultValue={settings.testAddressEn} />
          <Area id="testHoursZhHk" label="办公时间（繁体）" defaultValue={settings.testHoursZhHk} />
          <Area id="testHoursSc" label="办公时间（简体）" defaultValue={settings.testHoursSc} />
          <Area id="testHoursEn" label="办公时间（英文）" defaultValue={settings.testHoursEn} />
        </div>
        <div className="admin-card">
          <h2>正式套联系方式</h2>
          <p className="admin-muted">未提供的项目请留空，不要编造正式电话、电邮或地址。不要填写牌照业务地址，除非另行批准。</p>
          <Field id="officialPhone" label="电话" defaultValue={settings.officialPhone} />
          <Field id="officialEmail" label="电邮" type="email" defaultValue={settings.officialEmail} />
          <Field id="officialWhatsapp" label="WhatsApp（可留空）" defaultValue={settings.officialWhatsapp} />
          <Area id="officialAddressZhHk" label="地址（繁体）" defaultValue={settings.officialAddressZhHk} />
          <Area id="officialAddressSc" label="地址（简体）" defaultValue={settings.officialAddressSc} />
          <Area id="officialAddressEn" label="地址（英文）" defaultValue={settings.officialAddressEn} />
          <Area id="officialHoursZhHk" label="办公时间（繁体）" defaultValue={settings.officialHoursZhHk} />
          <Area id="officialHoursSc" label="办公时间（简体）" defaultValue={settings.officialHoursSc} />
          <Area id="officialHoursEn" label="办公时间（英文）" defaultValue={settings.officialHoursEn} />
        </div>
      </div>

      <button className="admin-btn" type="submit">
        保存配置
      </button>
    </form>
  );
}

function Field({ id, label, defaultValue, type = "text" }: { id: string; label: string; defaultValue: string; type?: string }) {
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} defaultValue={defaultValue} />
    </div>
  );
}

function Area({ id, label, defaultValue }: { id: string; label: string; defaultValue: string }) {
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} name={id} defaultValue={defaultValue} rows={2} />
    </div>
  );
}

