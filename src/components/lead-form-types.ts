import type { Dictionary } from "@/lib/dictionaries";
import type { Locale, ServiceValue } from "@/lib/i18n";

export type LeadFormVariant = "home" | "contact" | "visit";

export type LeadFormProps = {
  dict: Dictionary;
  variant: LeadFormVariant;
  locale: Locale;
  sourcePage: string;
  initialServices?: ServiceValue[];
  initialInterest?: string;
};
