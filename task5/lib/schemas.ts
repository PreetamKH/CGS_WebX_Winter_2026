import { z } from "zod";

export const   CATEGORIES = [
    "Food",
    "Travel",
    "Study",
    "Shopping",
    "Bills",
    "Other",
] as const;

export const ExpenseInputSchema = z.object({
    title: z
        .string({ error: "Title is required" })
        .trim()
        .min(1, "Title cannot be empty")
        .max(100, "Title must be 100 characters or fewer"),
    amount: z
        .number({ error: "Amount must be a number" })
        .positive("Amount must be greater than 0")
        .max(10_000_000, "Amount is too large"),
    category: z.enum(CATEGORIES, { error: "Invalid category" }),
    date: z.iso.date({ error: "Date must be in YYYY-MM-DD format" }),
});

export type ExpenseInput = z.infer<typeof ExpenseInputSchema>;

export const ExpenseSchema = ExpenseInputSchema.extend({
    id: z.number().int().positive(),
});

export const ExpenseListSchema = z.array(ExpenseSchema);

export type Expense = z.infer<typeof ExpenseSchema>;