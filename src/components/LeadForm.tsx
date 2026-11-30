"use client";

import { LeadFormLive } from "@/components/LeadFormLive";
import { LeadFormStatic } from "@/components/LeadFormStatic";
import type { LeadFormProps } from "@/components/lead-form-types";

export function LeadForm(props: LeadFormProps) {
  if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1") {
    return <LeadFormStatic {...props} />;
  }
  return <LeadFormLive {...props} />;
}
