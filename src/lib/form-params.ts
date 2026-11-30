import { planValues, serviceValues, type PlanValue, type ServiceValue } from "@/lib/i18n";

function isService(value: string): value is ServiceValue {
  return (serviceValues as readonly string[]).includes(value);
}

function isPlan(value: string): value is PlanValue {
  return (planValues as readonly string[]).includes(value);
}

export function parseServicesParam(value: string | string[] | undefined): ServiceValue[] {
  const raw = Array.isArray(value) ? value.join(",") : value ?? "";
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(isService);
}

export function parsePlanParam(value: string | string[] | undefined): PlanValue | "" {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw && isPlan(raw)) return raw;
  return "";
}

export const planServices: Record<PlanValue, ServiceValue[]> = {
  formation: ["formation"],
  secretary: ["secretary"],
  bundled: ["formation", "secretary", "virtual"],
};
