"use client";
import { ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

export default function SalesInvestmentChart({ data }:{ data:{ date:string; sales:number; investedCum:number }[] }) {
  return (
    <div className="w-full h-64 rounded-2xl p-4 shadow bg-white">
      <div className="font-semibold mb-2">Sales & Community Investment</div>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" hide />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Bar yAxisId="left" dataKey="sales" />
          <Line yAxisId="right" dataKey="investedCum" dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
