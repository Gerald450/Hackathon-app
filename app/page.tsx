import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-6 space-y-6">
      <h1 className="text-3xl font-extrabold">The Golden Finance</h1>
      <p className="text-gray-600">Empowering Pine Bluff through Financial Education & Community Investment.</p>
      <div className="flex gap-3">
        <Link href="/learn" className="px-4 py-2 rounded-xl bg-black text-white">Learn with FTB</Link>
        <Link href="/invest" className="px-4 py-2 rounded-xl bg-white shadow">Invest in Local</Link>
        <Link href="/dashboard" className="px-4 py-2 rounded-xl bg-white shadow">Dashboard</Link>
      </div>
      <p className="text-xs text-gray-500">Educational tool. Not investment, legal, or tax advice.</p>
    </main>
  );
}
