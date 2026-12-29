import type { ExpenseInput } from "./schemas";

export type Expense = ExpenseInput & { id: number };

const seed: Expense[] = [
  { id: 1, title: "Lunch", amount: 120, category: "Food", date: "2026-12-27" },
  { id: 2, title: "Metro card", amount: 500, category: "Travel", date: "2026-12-26" },
  { id: 3, title: "Notebook", amount: 80, category: "Study", date: "2026-12-25" },
];

const globalStore = globalThis as typeof globalThis & {
  expenseStore?: { items: Expense[]; nextId: number };
};
const store = (globalStore.expenseStore ??= { items: [...seed], nextId: 4 });

export async function getExpenses(): Promise<Expense[]> {
  return [...store.items].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getExpense(id: number): Promise<Expense | undefined> {
  return store.items.find((expense) => expense.id === id);
}

export async function createExpense(input: ExpenseInput): Promise<Expense> {
  const expense: Expense = { id: store.nextId++, ...input };
  store.items.push(expense);
  return expense;
}