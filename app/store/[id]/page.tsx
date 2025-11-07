import { notFound } from "next/navigation";
import { stores } from "@/lib/data";
import { computeSVI } from "@/lib/svi";
import SVIChart from "@/components/SVIChart";
import SalesInvestmentChart from "@/components/SalesInvestmentChart";
import { InsightBubble } from "@/components/InsightBubble";

export default async function StoreDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;                 // ✅ unwrap the Promise
  const store = stores.find((s) => s.id === id); // ❌ no 'await' here—it's sync

  if (!store) return notFound();

  const svi = computeSVI(store.series);
  const sviData = store.series.map((p, i) => ({ date: p.date, svi: Number(svi[i].toFixed(1)) }));
  const investedCum = store.series.map((_, i) => 1000 + i * 10);
  const salesInvestData = store.series.map((p, i) => ({ date: p.date, sales: p.sales, investedCum: investedCum[i] }));

  return (
    <main className="p-6 space-y-4">
      {/* ...your existing JSX... */}
      <SVIChart data={sviData} />
      <SalesInvestmentChart data={salesInvestData} />
      <InsightBubble prev={svi[svi.length - 8]} curr={svi[svi.length - 1]} />
      <p className="text-xs text-gray-500">
        Educational tool. Not investment, legal, or tax advice. SVI is a composite signal from sales growth, margin, inventory efficiency, and refund rate.
      </p>
    </main>
  );
}
