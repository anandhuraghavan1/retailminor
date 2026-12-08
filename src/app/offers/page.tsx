import { PageShell } from "@/components/common/PageHeader";
import { OfferTabs } from "@/components/recommendations/PersonalizedOffers";
import { getOffers } from "@/services/offerService";

export default async function OffersPage() {
  const { discounts, combos } = await getOffers();

  return (
    <PageShell title="Offers" text="Savings applied automatically at your basket.">
      <p className="mb-6 rounded-[3px] bg-gold/30 px-4 py-3 text-sm font-semibold">Extra 5% off when your basket has 3 or more different items.</p>
      <OfferTabs discounts={discounts} combos={combos} />
    </PageShell>
  );
}
