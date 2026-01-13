"use client";

import { useState } from "react";
import { useExpenses } from "@/app/context/ExpenseContext";
import { formatCurrency } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { ChevronDown, Pencil, Trash2, X, Check } from "lucide-react";
import { Expense, CATEGORIES, Category } from "@/app/types";
import { cn } from "@/lib/utils";
import { DeleteConfirmModal } from "./DeleteConfirmModal";

export function ExpensesHistoryView() {
  const { expenses, updateExpense, deleteExpense } = useExpenses();
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);

  // Group expenses by month
  const monthlyData = expenses.reduce((acc, expense) => {
    const monthKey = format(parseISO(expense.date), "yyyy-MM");
    if (!acc[monthKey]) {
      acc[monthKey] = {
        month: monthKey,
        total: 0,
        count: 0,
        expenses: [] as Expense[],
      };
    }
    acc[monthKey].total += Number(expense.amount);
    acc[monthKey].count += 1;
    acc[monthKey].expenses.push(expense);
    return acc;
  }, {} as Record<string, { month: string; total: number; count: number; expenses: Expense[] }>);

  // Sort by month (newest first)
  const sortedMonths = Object.values(monthlyData).sort(
    (a, b) => b.month.localeCompare(a.month)
  );

  const handleToggleMonth = (month: string) => {
    setExpandedMonth(expandedMonth === month ? null : month);
    setEditingExpense(null);
    setExpenseToDelete(null);
  };

  const handleStartEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setEditAmount(expense.amount.toString().replace(".", ","));
    setEditCategory(expense.category);
    setExpenseToDelete(null);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
    setEditAmount("");
    setEditCategory(null);
  };

  const handleSaveEdit = async () => {
    if (!editingExpense || !editCategory) return;

    const amount = parseFloat(editAmount.replace(",", "."));
    if (isNaN(amount) || amount <= 0) return;

    setLoading(true);
    try {
      await updateExpense(editingExpense.id, amount, editCategory);
      setEditingExpense(null);
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      alert("Erro ao atualizar despesa");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (expense: Expense) => {
    setExpenseToDelete(expense);
    setEditingExpense(null);
  };

  const handleConfirmDelete = async () => {
    if (!expenseToDelete) return;

    setLoading(true);
    try {
      await deleteExpense(expenseToDelete.id);
      setExpenseToDelete(null);
    } catch (error) {
      console.error("Erro ao deletar:", error);
      alert("Erro ao deletar despesa");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelDelete = () => {
    setExpenseToDelete(null);
  };

  return (
    <div className="flex flex-col h-full bg-brand-blue-light/30 relative overflow-y-auto pb-24">
      <div className="pt-12 pb-8 px-6">
        <h1 className="text-3xl font-bold text-foreground mb-1">Histórico</h1>
        <p className="text-gray-500">Toque no mês para ver detalhes</p>
      </div>

      <div className="flex-1 px-6 space-y-4">
        {sortedMonths.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            Nenhum histórico ainda.
          </div>
        ) : (
          sortedMonths.map((monthData, index) => {
            const monthDate = parseISO(`${monthData.month}-01`);
            const monthName = format(monthDate, "MMMM yyyy", { locale: ptBR });
            const isExpanded = expandedMonth === monthData.month;
            
            // Sort expenses by date (newest first)
            const sortedExpenses = [...monthData.expenses].sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            );

            return (
              <motion.div
                key={monthData.month}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {/* Month Header - Clickable */}
                <button
                  onClick={() => handleToggleMonth(monthData.month)}
                  className="w-full p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-foreground capitalize">
                      {monthName}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {monthData.count} {monthData.count === 1 ? "gasto" : "gastos"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-red-500">
                      {formatCurrency(monthData.total)}
                    </span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={24} className="text-gray-400" />
                    </motion.div>
                  </div>
                </button>

                {/* Expanded Expenses List */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-gray-100">
                        {sortedExpenses.map((expense) => {
                          const isEditing = editingExpense?.id === expense.id;
                          const catInfo = CATEGORIES.find(c => c.id === expense.category);

                          return (
                            <div
                              key={expense.id}
                              className="px-6 py-4 border-b border-gray-50 last:border-b-0"
                            >
                              {isEditing ? (
                                /* Edit Mode */
                                <div className="space-y-4">
                                  <div className="flex items-center gap-3">
                                    <span className="text-gray-500">R$</span>
                                    <input
                                      type="text"
                                      inputMode="decimal"
                                      value={editAmount}
                                      onChange={(e) => setEditAmount(e.target.value.replace(/[^0-9,]/g, ""))}
                                      className="flex-1 text-2xl font-bold text-foreground bg-gray-100 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-brand-green"
                                      autoFocus
                                    />
                                  </div>
                                  
                                  {/* Category Selector */}
                                  <div className="flex flex-wrap gap-2">
                                    {CATEGORIES.map((cat) => (
                                      <button
                                        key={cat.id}
                                        onClick={() => setEditCategory(cat.id)}
                                        className={cn(
                                          "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                                          editCategory === cat.id
                                            ? `${cat.color} text-gray-800`
                                            : "bg-gray-100 text-gray-500"
                                        )}
                                      >
                                        {cat.label}
                                      </button>
                                    ))}
                                  </div>

                                  {/* Action Buttons */}
                                  <div className="flex gap-2">
                                    <button
                                      onClick={handleCancelEdit}
                                      disabled={loading}
                                      className="flex-1 h-10 bg-gray-100 text-gray-600 rounded-xl font-medium flex items-center justify-center gap-2"
                                    >
                                      <X size={18} />
                                      Cancelar
                                    </button>
                                    <button
                                      onClick={handleSaveEdit}
                                      disabled={loading || !editAmount || !editCategory}
                                      className="flex-1 h-10 bg-brand-green text-white rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                      <Check size={18} />
                                      {loading ? "Salvando..." : "Salvar"}
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                /* View Mode */
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className={cn(
                                        "w-3 h-3 rounded-full",
                                        catInfo?.color || "bg-gray-300"
                                      )} />
                                      <span className="font-semibold text-foreground">
                                        {expense.category}
                                      </span>
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1">
                                      {format(parseISO(expense.date), "dd/MM 'às' HH:mm", { locale: ptBR })}
                                      {expense.note && (
                                        <span className="ml-2 text-gray-500">• {expense.note}</span>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-3">
                                    <span className="font-bold text-lg text-red-500">
                                      {formatCurrency(Number(expense.amount))}
                                    </span>

                                    {/* Edit/Delete Buttons */}
                                    <div className="flex gap-1">
                                      <button
                                        onClick={() => handleStartEdit(expense)}
                                        className="p-2 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
                                      >
                                        <Pencil size={18} />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteClick(expense)}
                                        className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                      >
                                        <Trash2 size={18} />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        expense={expenseToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        loading={loading}
      />
    </div>
  );
}
