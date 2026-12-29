import { connection } from "next/server";
import { z } from "zod";
import { createExpense, getExpenses } from "@/lib/expenses";
import { ExpenseInputSchema } from "@/lib/schemas";

export async function GET() {
  await connection();
  try {
    const expenses = await getExpenses();
    return Response.json(expenses);
  } catch (error) {
    console.error("GET /api/expenses failed:", error);
    return Response.json(
      { error: "Could not load expenses" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON" },
      { status: 400 }
    );
  }

  const result = ExpenseInputSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: "Validation failed", details: z.flattenError(result.error) },
      { status: 400 }
    );
  }

  try {
    const expense = await createExpense(result.data);
    return Response.json(expense, { status: 201 });
  } catch (error) {
    console.error("POST /api/expenses failed:", error);
    return Response.json(
      { error: "Could not save expense" },
      { status: 500 }
    );
  }
}