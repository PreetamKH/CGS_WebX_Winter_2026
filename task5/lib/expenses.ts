import { sql } from "./db";
import {
  CategoryTotalListSchema,
  ExpenseListSchema,
  ExpenseSchema,
} from "./schemas";
import type { Expense, ExpenseInput, ExpenseUpdate } from "./schemas";

export async function getExpenses(): Promise<Expense[]> {
  const rows = await sql`
    SELECT id, title, amount::float8 AS amount, category,
           to_char(date, 'YYYY-MM-DD') AS date
    FROM expenses
    ORDER BY expenses.date DESC, expenses.id DESC
  `;
  return ExpenseListSchema.parse(rows);
}

export async function getExpense(id: number): Promise<Expense | undefined> {
  if (!Number.isInteger(id)) {
    return undefined;
  }
  const rows = await sql`
    SELECT id, title, amount::float8 AS amount, category,
           to_char(date, 'YYYY-MM-DD') AS date
    FROM expenses
    WHERE id = ${id}
  `;
  return rows.length > 0 ? ExpenseSchema.parse(rows[0]) : undefined;
}

export async function createExpense(input: ExpenseInput): Promise<Expense> {
  const rows = await sql`
    INSERT INTO expenses (title, amount, category, date)
    VALUES (${input.title}, ${input.amount}, ${input.category}, ${input.date})
    RETURNING id, title, amount::float8 AS amount, category,
              to_char(date, 'YYYY-MM-DD') AS date
  `;
  return ExpenseSchema.parse(rows[0]);
}

export async function updateExpense(
  id: number,
  changes: ExpenseUpdate
): Promise<Expense | undefined> {
  const existing = await getExpense(id);
  if (!existing) {
    return undefined;
  }

  const rows = await sql`
    UPDATE expenses
    SET title = ${changes.title ?? existing.title},
        amount = ${changes.amount ?? existing.amount},
        category = ${changes.category ?? existing.category},
        date = ${changes.date ?? existing.date}
    WHERE id = ${id}
    RETURNING id, title, amount::float8 AS amount, category,
              to_char(date, 'YYYY-MM-DD') AS date
  `;
  return rows.length > 0 ? ExpenseSchema.parse(rows[0]) : undefined;
}

export async function deleteExpense(id: number): Promise<boolean> {
  const rows = await sql`DELETE FROM expenses WHERE id = ${id} RETURNING id`;
  return rows.length > 0;
}

export async function getCategoryTotals() {
  const rows = await sql`
    SELECT category, SUM(amount)::float8 AS total, COUNT(*)::int AS count
    FROM expenses
    GROUP BY category
    ORDER BY total DESC
  `;
  return CategoryTotalListSchema.parse(rows);
}