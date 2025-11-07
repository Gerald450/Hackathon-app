"use client";
import { useState } from "react";

const lessons = [
  { id:"save", title:"How to Save Money", bullets:["Pay yourself first (10%)","Automate transfers","Cut 1 recurring expense"] },
  { id:"budget", title:"Budgeting Basics", bullets:["50/30/20 rule","Track 3 categories","Weekly 10-min review"] },
  { id:"invest", title:"Intro to Investing", bullets:["Compound growth","Index funds concept","Risk vs reward"] },
];

export default function Learn() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Financial Training Bot</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {lessons.map(L => (
          <div key={L.id} className="rounded-2xl p-4 shadow bg-white">
            <div className="font-semibold">{L.title}</div>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {L.bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
            <button className="mt-3 px-3 py-2 rounded-xl bg-black text-white"
              onClick={()=>setDone(d=>[...new Set([...d, L.id])])}>
              Mark Complete
            </button>
          </div>
        ))}
      </div>
      <div className="text-sm text-gray-600">Progress: {done.length}/{lessons.length} lessons</div>
    </main>
  );
}
