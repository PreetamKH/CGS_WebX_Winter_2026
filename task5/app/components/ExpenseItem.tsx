"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ExpenseForm from "./ExpenseForm";
import type { Expense } from "@/lib/schemas";

interface ExpenseItemProps {
  expense: Expense;
}

export default function ExpenseItem({ expense }: ExpenseItemProps) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (!window.confirm('Delete "' + expense.title + '"?')) {
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch("/api/expenses/" + expense.id, {
        method: "DELETE",
      });
      if (res.ok || res.status === 404) {
        router.refresh();
      } else {
        setError("Could not delete (status " + res.status + ")");
      }
    } catch {
      setError("Network error. Check your internet connection.");
    } finally {
      setDeleting(false);
    }
  }

  if (editing) {
    return (
      <li>
        <ExpenseForm
          expense={expense}
          onDone={() => setEditing(false)}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="rounded-lg border border-gray-300 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Link
            href={"/expenses/" + expense.id}
            className="font-medium text-blue-600 hover:underline"
          >
            {expense.title}
          </Link>
          <p className="text-sm text-gray-500">
            {expense.category} · {expense.date}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-medium">₹{expense.amount.toFixed(2)}</span>
          <button
            onClick={() => setEditing(true)}
            className="text-sm text-blue-600 hover:underline"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-sm text-red-600 hover:underline disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </li>
  );
}