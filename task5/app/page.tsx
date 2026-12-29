import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getExpenses } from "@/lib/expenses";

async function ExpenseList() {
  await connection();
  const expenses = await getExpenses();
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <>
      <p className="mb-6 text-lg">Total spent: ₹{total.toFixed(2)}</p>

      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul className="space-y-2">
          {expenses.map((expense) => (
            <li
              key={expense.id}
              className="flex items-center justify-between rounded-lg border border-gray-300 p-3"
            >
              <Link
                href={"/expenses/" + expense.id}
                className="font-medium text-blue-600 hover:underline"
              >
                {expense.title}
              </Link>
              <span>
                ₹{expense.amount.toFixed(2)} · {expense.category}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-2 text-3xl font-bold">Expense Tracker</h1>
      <Suspense fallback={<p>Loading expenses...</p>}>
        <ExpenseList />
      </Suspense>
    </main>
  );
}