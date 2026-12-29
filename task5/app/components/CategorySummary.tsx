import { connection } from "next/server";
import { getCategoryTotals } from "@/lib/expenses";

export default async function CategorySummary() {
  await connection();
  const totals = await getCategoryTotals();
  const grandTotal = totals.reduce((sum, row) => sum + row.total, 0);

  if (totals.length === 0) {
    return <p className="mb-8">No spending to summarize yet.</p>;
  }

  return (
    <section className="mb-8">
      <h2 className="mb-1 text-xl font-semibold">Spending by category</h2>
      <p className="mb-4 text-lg">Total spent: ₹{grandTotal.toFixed(2)}</p>
      <ul className="space-y-3">
        {totals.map((row) => {
          const percent = grandTotal > 0 ? (row.total / grandTotal) * 100 : 0;
          return (
            <li key={row.category}>
              <div className="flex justify-between text-sm">
                <span>
                  {row.category} ({row.count})
                </span>
                <span>
                  ₹{row.total.toFixed(2)} · {percent.toFixed(0)}%
                </span>
              </div>
              <div className="h-2 rounded bg-gray-200">
                <div
                  className="h-2 rounded bg-blue-600"
                  style={{ width: percent + "%" }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}