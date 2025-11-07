import { stores } from "@/lib/data";
import Link from "next/link";

export default function Invest() {
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Invest in Local Businesses</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {stores.map(s => (
          <Link key={s.id} href={`/store/${s.id}`} className="rounded-2xl shadow p-4 bg-white hover:shadow-md">
            <div className="font-semibold">{s.name}</div>
            <div className="text-sm text-gray-500">{s.sector}</div>
            <div className="mt-2 text-sm">Goal ${s.goal.toLocaleString()} • {Math.round(s.fundedPct*100)}% funded</div>
            <div className="mt-2 text-xs text-gray-500">Tap to view charts</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
