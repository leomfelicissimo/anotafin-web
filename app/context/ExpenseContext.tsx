"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Expense, Category } from "../types";
import { useAuth } from "./AuthContext";

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (amount: number, category: Category, note?: string) => Promise<void>;
  updateExpense: (id: string, amount: number, category?: Category, note?: string) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  totalAmount: number;
  loading: boolean;
  refreshExpenses: () => Promise<void>;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, familyId } = useAuth();

  const loadExpenses = useCallback(async () => {
    if (!familyId) {
      setExpenses([]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`/api/expenses?familyId=${familyId}`);
      const data = await response.json();

      if (data.expenses) {
        setExpenses(data.expenses);
        console.log("✅ Loaded expenses:", data.expenses.length);
      } else {
        console.error("❌ Error loading expenses:", data.error);
        setExpenses([]);
      }
    } catch (error) {
      console.error("❌ Error loading expenses:", error);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  }, [familyId]);

  useEffect(() => {
    if (user && familyId) {
      loadExpenses();
    } else {
      setExpenses([]);
      setLoading(false);
    }
  }, [user, familyId, loadExpenses]);

  const addExpense = async (amount: number, category: Category, note?: string) => {
    if (!familyId || !user) {
      throw new Error("Usuário não autenticado ou família não encontrada");
    }

    const response = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        familyId,
        userId: user.id,
        amount,
        category,
        note,
        date: new Date().toISOString(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Erro ao adicionar despesa");
    }

    if (data.expense) {
      console.log("✅ Expense added:", data.expense);
      setExpenses((prev) => [data.expense, ...prev]);
    }
  };

  const updateExpense = async (id: string, amount: number, category?: Category, note?: string) => {
    if (!user) {
      throw new Error("Usuário não autenticado");
    }

    const response = await fetch("/api/expenses", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        userId: user.id,
        amount,
        category,
        note,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Erro ao atualizar despesa");
    }

    if (data.expense) {
      console.log("✅ Expense updated:", data.expense);
      setExpenses((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...data.expense } : e))
      );
    }
  };

  const deleteExpense = async (id: string) => {
    if (!user) {
      throw new Error("Usuário não autenticado");
    }

    const response = await fetch(`/api/expenses?id=${id}&userId=${user.id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Erro ao deletar despesa");
    }

    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const totalAmount = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        totalAmount,
        loading,
        refreshExpenses: loadExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error("useExpenses must be used within an ExpenseProvider");
  }
  return context;
}
