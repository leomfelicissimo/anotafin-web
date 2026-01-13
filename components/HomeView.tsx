"use client";

import { useExpenses } from "@/app/context/ExpenseContext";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";

export function HomeView() {
  const { expenses } = useExpenses();

  // Get current month expenses
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  const currentMonthExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return (
      expenseDate.getFullYear() === currentYear &&
      expenseDate.getMonth() === currentMonth
    );
  });

  const totalAmount = currentMonthExpenses.reduce((acc, curr) => acc + Number(curr.amount), 0);

  // Sort expenses by date desc
  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  const currentMonthName = new Date().toLocaleString("pt-BR", { month: "long" }).toUpperCase();

  return (
    <div className="flex flex-col h-full bg-background relative">
      {/* Header / Total Section */}
      <div className="pt-12 pb-8 px-6 flex flex-col items-center justify-center bg-brand-green-light/30 rounded-b-[3rem] shadow-sm">
        <h1 className="text-brand-green font-bold text-lg mb-2 opacity-80 uppercase tracking-widest">
          {currentMonthName}
        </h1>
        <motion.div
          key={totalAmount}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-5xl font-bold text-foreground tracking-tighter"
        >
          {formatCurrency(totalAmount)}
        </motion.div>
        <p className="text-sm text-gray-400 font-medium mt-1">
          total gasto
        </p>
        <p className="text-sm text-gray-500 mt-6">
          &larr; Deslize para ver o ranking
        </p>
      </div>

      {/* Recent Expenses List */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        <h2 className="text-xl font-bold text-foreground mb-4">Recentes</h2>
        {recentExpenses.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            Nenhuma despesa ainda.
            <br />
            Toque no + para começar!
          </div>
        ) : (
          <div className="space-y-3 pb-24">
            {recentExpenses.map((expense, i) => (
              <motion.div
                key={expense.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-lg">{expense.category}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(expense.date).toLocaleDateString("pt-BR", {
                      weekday: "short",
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                </div>
                <span className="font-bold text-xl text-red-500">
                  - {formatCurrency(Number(expense.amount))}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

