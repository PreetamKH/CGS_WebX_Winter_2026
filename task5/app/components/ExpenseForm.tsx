"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import {
  ApiErrorSchema,
  CATEGORIES,
  ExpenseInputSchema,
  isCategory,
} from "@/lib/schemas";
import type { Category, Expense } from "@/lib/schemas";

type FieldErrors = Record<string, string[] | undefined>;

interface ExpenseFormProps {
  expense?: Expense;
  onDone?: () => void;
  onCancel?: () => void;
}

const inputClass =
  "w-full rounded-md border border-gray-300 bg-transparent p-2 text-base";

export default function ExpenseForm({
  expense,
  onDone,
  onCancel,
}: ExpenseFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(expense?.title ?? "");
  const [amount, setAmount] = useState(expense ? String(expense.amount) : "");
  const [category, setCategory] = useState<Category>(
    expense?.category ?? "Food"
  );
  const [date, setDate] = useState(expense?.date ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const editingId = expense?.id;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const parsed = ExpenseInputSchema.safeParse({
      title,
      amount: Number(amount),
      category,
      date,
    });

    if (!parsed.success) {
      setErrors(z.flattenError(parsed.error).fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      const url =
        editingId === undefined
          ? "/api/expenses"
          : "/api/expenses/" + editingId;
      const res = await fetch(url, {
        method: editingId === undefined ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const data: unknown = await res.json().catch(() => null);
        const apiError = ApiErrorSchema.safeParse(data);
        if (apiError.success) {
          setErrors(apiError.data.details?.fieldErrors ?? {});
          setServerError(apiError.data.error);
        } else {
          setServerError("Request failed (status " + res.status + ")");
        }
        return;
      }

      if (editingId === undefined) {
        setTitle("");
        setAmount("");
        setCategory("Food");
        setDate("");
      }
      router.refresh();
      onDone?.();
    } catch {
      setServerError("Network error. Check your internet connection.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-3 rounded-lg border border-gray-300 p-4"
    >
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          className={inputClass}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        {errors.title?.[0] && (
          <p className="mt-1 text-sm text-red-600">{errors.title[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="amount" className="mb-1 block text-sm font-medium">
            Amount (₹)
          </label>
          <input
            id="amount"
            inputMode="decimal"
            className={inputClass}
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
          {errors.amount?.[0] && (
            <p className="mt-1 text-sm text-red-600">{errors.amount[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium">
            Category
          </label>
          <select
            id="category"
            className={inputClass}
            value={category}
            onChange={(event) => {
              const value = event.target.value;
              if (isCategory(value)) {
                setCategory(value);
              }
            }}
          >
            {CATEGORIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {errors.category?.[0] && (
            <p className="mt-1 text-sm text-red-600">{errors.category[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="date" className="mb-1 block text-sm font-medium">
          Date
        </label>
        <div className="flex gap-2">
          <input
            id="date"
            type="date"
            className={inputClass}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          <button
            type="button"
            className="rounded-md border border-gray-300 px-3 text-sm"
            onClick={() => setDate(new Date().toLocaleDateString("en-CA"))}
          >
            Today
          </button>
        </div>
        {errors.date?.[0] && (
          <p className="mt-1 text-sm text-red-600">{errors.date[0]}</p>
        )}
      </div>

      {serverError && (
        <p className="rounded-md bg-red-50 p-2 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting
            ? "Saving..."
            : editingId === undefined
              ? "Add expense"
              : "Save changes"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-gray-300 px-4 py-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}