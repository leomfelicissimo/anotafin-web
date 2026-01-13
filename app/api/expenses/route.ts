// API Route: Expenses CRUD
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Fetch expenses for a family
export async function GET(request: NextRequest) {
  const familyId = request.nextUrl.searchParams.get("familyId");

  if (!familyId) {
    return NextResponse.json({ error: "familyId is required" }, { status: 400 });
  }

  try {
    const expenses = await prisma.expense.findMany({
      where: { familyId },
      orderBy: { date: "desc" },
    });

    // Convert Decimal to number for JSON serialization
    const formattedExpenses = expenses.map((exp: typeof expenses[number]) => ({
      ...exp,
      amount: Number(exp.amount),
    }));

    return NextResponse.json({ expenses: formattedExpenses });
  } catch (error) {
    console.error("Error fetching expenses:", error);
    return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 });
  }
}

// POST: Create a new expense
export async function POST(request: NextRequest) {
  try {
    const { familyId, userId, amount, category, note, date } = await request.json();

    if (!familyId || !userId || !amount || !category) {
      return NextResponse.json(
        { error: "familyId, userId, amount, and category are required" },
        { status: 400 }
      );
    }

    // Verify user belongs to this family
    const membership = await prisma.familyMember.findFirst({
      where: { userId, familyId },
    });

    if (!membership) {
      return NextResponse.json(
        { error: "User does not belong to this family" },
        { status: 403 }
      );
    }

    const expense = await prisma.expense.create({
      data: {
        familyId,
        userId,
        amount,
        category,
        note: note || null,
        date: date ? new Date(date) : new Date(),
      },
    });

    return NextResponse.json({
      expense: {
        ...expense,
        amount: Number(expense.amount),
      },
    });
  } catch (error) {
    console.error("Error creating expense:", error);
    return NextResponse.json({ error: "Failed to create expense" }, { status: 500 });
  }
}

// PATCH: Update an expense
export async function PATCH(request: NextRequest) {
  try {
    const { id, userId, amount, category, note } = await request.json();

    if (!id || !userId) {
      return NextResponse.json(
        { error: "id and userId are required" },
        { status: 400 }
      );
    }

    // Verify expense exists and user has access
    const expense = await prisma.expense.findUnique({
      where: { id },
      include: { family: { include: { members: true } } },
    });

    if (!expense) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 });
    }

    // Check if user is a member of the family
    const isMember = expense.family.members.some((m: { userId: string }) => m.userId === userId);
    if (!isMember) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    // Build update data
    const updateData: { amount?: number; category?: string; note?: string | null } = {};
    if (amount !== undefined) updateData.amount = amount;
    if (category !== undefined) updateData.category = category;
    if (note !== undefined) updateData.note = note || null;

    const updatedExpense = await prisma.expense.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      expense: {
        ...updatedExpense,
        amount: Number(updatedExpense.amount),
      },
    });
  } catch (error) {
    console.error("Error updating expense:", error);
    return NextResponse.json({ error: "Failed to update expense" }, { status: 500 });
  }
}

// DELETE: Delete an expense
export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  const userId = request.nextUrl.searchParams.get("userId");

  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  try {
    // Verify expense exists and user has access
    const expense = await prisma.expense.findUnique({
      where: { id },
      include: { family: { include: { members: true } } },
    });

    if (!expense) {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 });
    }

    // Check if user is a member of the family
    const isMember = expense.family.members.some((m: { userId: string }) => m.userId === userId);
    if (!isMember) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }

    await prisma.expense.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting expense:", error);
    return NextResponse.json({ error: "Failed to delete expense" }, { status: 500 });
  }
}

