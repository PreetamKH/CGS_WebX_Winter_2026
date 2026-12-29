import { Suspense } from "react";
import { connection } from "next/server";
import { getExpenses } from "@/lib/expenses";
import CategorySummary from "./components/CategorySummary";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseItem from "./components/ExpenseItem";

async function ExpenseList() {
  await connection();
  const expenses = await getExpenses();

  if (expenses.length === 0) {
    return <p>No expenses yet. Add your first one above.</p>;
  }

  return (
    <ul className="space-y-2">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} />
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Expense Tracker</h1>

      <section className="mb-8">
        <h2 className="mb-2 text-xl font-semibold">Add an expense</h2>
        <ExpenseForm />
      </section>

      <Suspense fallback={<p className="mb-8">Loading summary...</p>}>
        <CategorySummary />
      </Suspense>

      <section>
        <h2 className="mb-2 text-xl font-semibold">All expenses</h2>
        <Suspense fallback={<p>Loading expenses...</p>}>
          <ExpenseList />
        </Suspense>
      </section>
    </main>
  );
}