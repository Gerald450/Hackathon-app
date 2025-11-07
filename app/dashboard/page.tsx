import { stores } from "@/lib/data";
import { computeSVI } from "@/lib/svi";

export default function Dashboard() {
  const supported = stores.slice(0,2); // pretend user supported 2
  const lessonsCompleted = 2;

  const totalCirculated = 500; // demo number
  const payouts = 18;          // demo number

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Your Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl p-4 shadow bg-white">
          <div className="text-sm text-gray-500">Financial Literacy Progress</div>
          <div className="text-3xl font-bold">{lessonsCompleted}/3</div>
        </div>
        <div className="rounded-2xl p-4 shadow bg-white">
          <div className="text-sm text-gray-500">Businesses You Supported</div>
          <div className="text-3xl font-bold">{supported.length}</div>
        </div>
        <div className="rounded-2xl p-4 shadow bg-white">
          <div className="text-sm text-gray-500">Community Impact (Demo)</div>
          <div className="text-3xl font-bold">${totalCirculated}</div>
        </div>
      </div>

      <div className="rounded-2xl p-4 shadow bg-white">
        <div className="font-semibold mb-2">Your Stores</div>
        <ul className="text-sm">
          {supported.map(s=>{
            const svi = computeSVI(s.series);
            const v = svi[svi.length-1].toFixed(1);
            return <li key={s.id} className="py-1">{s.name}: SVI {v}</li>;
          })}
        </ul>
        <div className="mt-3 text-sm text-gray-600">Demo payouts received to date: ${payouts}</div>
      </div>
    </main>
  );
}
