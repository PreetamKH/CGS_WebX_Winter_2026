import { z } from "zod";
import { deleteExpense, updateExpense } from "@/lib/expenses";
import { ExpenseUpdateSchema, IdSchema } from "@/lib/schemas";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function readId(context: RouteContext): Promise<number | null> {
  const { id } = await context.params;
  const result = IdSchema.safeParse(id);
  return result.success ? result.data : null;
}

export async function PATCH(request: Request, context: RouteContext) {
  const id = await readId(context);
  if (id === null) {
    return Response.json({ error: "Invalid id" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON" },
      { status: 400 }
    );
  }

  const result = ExpenseUpdateSchema.safeParse(body);
  if (!result.success) {
    return Response.json(
      { error: "Validation failed", details: z.flattenError(result.error) },
      { status: 400 }
    );
  }

  try {
    const expense = await updateExpense(id, result.data);
    if (!expense) {
      return Response.json({ error: "Expense not found" }, { status: 404 });
    }
    return Response.json(expense);
  } catch (error) {
    console.error("PATCH /api/expenses/[id] failed:", error);
    return Response.json({ error: "Could not update expense" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const id = await readId(context);
  if (id === null) {
    return Response.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    const deleted = await deleteExpense(id);
    if (!deleted) {
      return Response.json({ error: "Expense not found" }, { status: 404 });
    }
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("DELETE /api/expenses/[id] failed:", error);
    return Response.json({ error: "Could not delete expense" }, { status: 500 });
  }
}