"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { CATEGORIES, Category } from "@/app/types";
import { useExpenses } from "@/app/context/ExpenseContext";
import { useAuth } from "@/app/context/AuthContext";
import { formatCurrency, cn } from "@/lib/utils";

interface AddExpenseFormProps {
  onClose: () => void;
}

export function AddExpenseForm({ onClose }: AddExpenseFormProps) {
  const { addExpense } = useExpenses();
  const { user, familyId } = useAuth();
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const val = parseFloat(amount.replace(",", ".")); // Handle PT comma
    if (!val || val <= 0 || !selectedCategory || loading) return;

    // Check if user and family are ready
    if (!user) {
      alert("Você precisa estar logado para adicionar gastos.");
      return;
    }

    if (!familyId) {
      alert("Família não encontrada. Recarregue a página ou entre em contato com o suporte.");
      console.error("Missing familyId:", { user: user.id, familyId });
      return;
    }

    setLoading(true);
    try {
      await addExpense(val, selectedCategory, description || undefined);
      // Reset form
      setAmount("");
      setSelectedCategory(null);
      setDescription("");
      onClose();
    } catch (error: any) {
      console.error("Error adding expense:", error);
      let errorMessage = error?.message || "Erro ao adicionar despesa. Tente novamente.";
      
      // More helpful error messages
      if (error?.code === 'PGRST116' || error?.message?.includes('does not exist')) {
        errorMessage = "As tabelas do banco não existem. Execute 'npm run db:push' para criar as tabelas.";
      } else if (error?.message?.includes('permission') || error?.message?.includes('policy')) {
        errorMessage = "Erro de permissão. Verifique se as políticas RLS foram aplicadas no Supabase.";
      }
      
      alert(errorMessage);
      setLoading(false);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers and one comma/dot
    const val = e.target.value.replace(/[^0-9,.]/g, "");
    setAmount(val);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      className="fixed inset-0 z-50 bg-white flex flex-col"
    >
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X size={28} className="text-gray-500" />
        </button>
        <span className="font-semibold text-lg text-gray-500">Nova Despesa</span>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="flex-1 flex flex-col px-6">
        {/* Amount Input */}
        <div className="flex flex-col items-center justify-center py-8">
            <div className="relative w-full">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl text-gray-400 font-light">R$</span>
                <input
                autoFocus
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={handleAmountChange}
                placeholder="0,00"
                className="w-full text-center text-6xl font-bold text-foreground bg-transparent border-none outline-none placeholder:text-gray-200"
                />
            </div>
        </div>

        {/* Categories */}
        <div className="mt-4">
          <label className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-4 block text-center">
            Escolha a Categoria
          </label>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "p-3 rounded-2xl transition-all duration-200 flex items-center justify-center font-bold text-base border-2",
                  selectedCategory === cat.id
                    ? `${cat.color} border-current text-gray-800 scale-105 shadow-md`
                    : "bg-gray-50 border-transparent text-gray-400 hover:bg-gray-100"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mt-6">
          <label className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-2 block text-center">
            Descrição (opcional)
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Compras do mês, Uber para o trabalho..."
            className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-2 border-transparent text-foreground placeholder:text-gray-300 focus:border-brand-green focus:outline-none transition-colors"
            maxLength={100}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="p-6 pb-10">
        <button
          onClick={() => handleSubmit()}
          disabled={!amount || !selectedCategory || loading}
          className={cn(
            "w-full h-16 rounded-full flex items-center justify-center text-xl font-bold text-white transition-all shadow-lg",
            amount && selectedCategory && !loading
              ? "bg-brand-green hover:bg-green-600 cursor-pointer"
              : "bg-gray-300 cursor-not-allowed"
          )}
        >
          {loading ? "Salvando..." : "Confirmar"}
        </button>
      </div>
    </motion.div>
  );
}

