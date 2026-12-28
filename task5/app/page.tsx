import Link from "next/link";
import Counter from "./components/Counter";
import { getExpenses } from "@/lib/expenses";

export default async function Home() {
  const expenses = await getExpenses();
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  console.log("Home page rendered on the server");

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-2 text-3xl font-bold">Expense Tracker</h1>
      <p className="mb-6 text-lg">Total spent: ₹{total.toFixed(2)}</p>

      <ul className="space-y-2">
        {expenses.map((expense) => (
          <li 
            key={expense.id} className="flex items-center justify-between rounded-lg border border-gray-300 p-3"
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

      <Counter/>
    </main>
  );
}