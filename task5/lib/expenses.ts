export interface Expense {
    id: number;
    title: string;
    amount: number;
    category: string;
    date: string;
}

const expenses: Expense[] = [
    { id: 1, title: "Lunch", amount: 120, category: "Food", date: "2026-12-27" },
    { id: 2, title: "Metro card", amount: 500, category: "Travel", date: "2026-12-26" },
    { id: 3, title: "Notebook", amount: 80, category: "Study", date: "2026-12-25"},
];

export async function getExpenses(): Promise<Expense[]> {
    return expenses;
}

export async function getExpense(id: number): Promise<Expense | undefined> {
    return expenses.find((expense) => expense.id === id);
}