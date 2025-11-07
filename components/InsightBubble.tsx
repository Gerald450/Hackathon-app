export function InsightBubble({ prev, curr }:{ prev:number; curr:number }) {
  const delta = curr - prev;
  const arrow = delta >= 0 ? "↑" : "↓";
  const tone = delta >= 0 ? "text-green-700 bg-green-50" : "text-red-700 bg-red-50";
  return (
    <div className={`rounded-xl p-3 ${tone} text-sm`}>
      <span className="font-semibold">This week:</span> SVI {arrow} {delta.toFixed(1)} points. 
      Fundamentals {delta>=0 ? "improved" : "softened"} versus last week.
    </div>
  );
}
