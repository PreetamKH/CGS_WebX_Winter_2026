import { sql } from "./db";
import { ExpenseListSchema, ExpenseSchema } from "./schemas";
import type { Expense, ExpenseInput } from "./schemas";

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