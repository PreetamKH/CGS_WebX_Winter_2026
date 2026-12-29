import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getExpense } from "@/lib/expenses";

interface ExpensePageProps {
  params: Promise<{ id: string }>;
}

async function ExpenseDetail({ params }: ExpensePageProps) {
  await connection();
  const { id } = await params;
  const expense = await getExpense(Number(id));

  if (!expense) {
    notFound();
  }

  return (
    <>
      <h1 className="mt-4 text-3xl font-bold">{expense.title}</h1>
      <p className="mt-2 text-lg">₹{expense.amount.toFixed(2)}</p>
      <p>Category: {expense.category}</p>
      <p>Date: {expense.date}</p>
    </>
  );
}

export default function ExpensePage({ params }: ExpensePageProps) {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Back
      </Link>
      <Suspense fallback={<p className="mt-4">Loading...</p>}>
        <ExpenseDetail params={params} />
      </Suspense>
    </main>
  );
}import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getExpense } from "@/lib/expenses";

interface ExpensePageProps {
  params: Promise<{ id: string }>;
}

async function ExpenseDetail({ params }: ExpensePageProps) {
  await connection();
  const { id } = await params;
  const expense = await getExpense(Number(id));

  if (!expense) {
    notFound();
  }

  return (
    <>
      <h1 className="mt-4 text-3xl font-bold">{expense.title}</h1>
      <p className="mt-2 text-lg">₹{expense.amount.toFixed(2)}</p>
      <p>Category: {expense.category}</p>
      <p>Date: {expense.date}</p>
    </>
  );
}

export default function ExpensePage({ params }: ExpensePageProps) {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Back
      </Link>
      <Suspense fallback={<p className="mt-4">Loading...</p>}>
        <ExpenseDetail params={params} />
      </Suspense>
    </main>
  );
}