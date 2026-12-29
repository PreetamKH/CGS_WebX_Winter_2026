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

export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

export const ExpenseUpdateSchema = ExpenseInputSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  "Provide at least one field to update"
);

export type ExpenseUpdate = z.infer<typeof ExpenseUpdateSchema>;

export const IdSchema = z.coerce
  .number({ error: "Id must be a number" })
  .int("Id must be a whole number")
  .positive("Id must be positive");

export const CategoryTotalSchema = z.object({
  category: z.string(),
  total: z.number(),
  count: z.number().int(),
});

export const CategoryTotalListSchema = z.array(CategoryTotalSchema);

export const ApiErrorSchema = z.object({
  error: z.string(),
  details: z
    .object({
      formErrors: z.array(z.string()),
      fieldErrors: z.record(z.string(), z.array(z.string())),
    })
    .optional(),
});