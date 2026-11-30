import type { Locale } from "@/lib/i18n";
import { loc, tCopy, type LString } from "@/lib/test-copy";
import { getPublicPrices, getPublicSettings } from "@/lib/cms/public";
import type { PriceKey } from "@/lib/cms/types";

export function PriceMark({
  locale,
  amount,
  unit,
  isSample,
}: {
  locale: Locale;
  amount: string;
  unit: LString;
  isSample: boolean;
}) {
  return (
    <div className="price-mark">
      {isSample ? <span className="price-badge">{loc(tCopy.samplePrice, locale)}</span> : null}
      <p className="price-amount">
        {amount}
        <span className="price-unit">{loc(unit, locale)}</span>
      </p>
    </div>
  );
}

export async function TestPriceFor({
  locale,
  id,
}: {
  locale: Locale;
  id: PriceKey;
}) {
  const settings = await getPublicSettings();
  if (!settings.testMode && settings.pricingMode === "enquiry") {
    return null;
  }
  const prices = await getPublicPrices();
  const price = prices.get(id);
  if (!price) return null;
  return <PriceMark locale={locale} amount={price.amount} unit={price.unit} isSample={price.isSample} />;
}
