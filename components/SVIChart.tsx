"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";

export default function SVIChart({ data }: { data: { date: string; svi: number }[] }) {
  return (
    <div className="w-full h-64 rounded-2xl p-4 shadow bg-white">
      <div className="font-semibold mb-2">Store Value Index (SVI)</div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" hide />
          <YAxis domain={[80, 130]} />
          <Tooltip />
          <ReferenceLine y={100} strokeDasharray="4 4" />
          <Line type="monotone" dataKey="svi" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
