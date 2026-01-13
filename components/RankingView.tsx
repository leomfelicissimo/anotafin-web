"use client";

import { useExpenses } from "@/app/context/ExpenseContext";
import { formatCurrency } from "@/lib/utils";
import { CATEGORIES, Category } from "@/app/types";
import { motion } from "framer-motion";

export function RankingView() {
  const { expenses, totalAmount } = useExpenses();

  // Aggregate by category
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<Category, number>);

  // Sort entries
  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .map(([cat, amount]) => ({
      category: cat as Category,
      amount,
      percentage: totalAmount > 0 ? (amount / totalAmount) * 100 : 0,
    }));

  const maxAmount = sortedCategories.length > 0 ? sortedCategories[0].amount : 0;

  return (
    <div className="flex flex-col h-full bg-brand-yellow-light/30 relative overflow-y-auto">
      <div className="pt-12 pb-8 px-6">
        <h1 className="text-3xl font-bold text-foreground mb-1">Ranking</h1>
        <p className="text-gray-500">Onde você mais gasta</p>
      </div>

      <div className="flex-1 px-6 pb-12 space-y-6">
        {sortedCategories.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            Nenhum dado para o ranking.
          </div>
        ) : (
          sortedCategories.map((item, index) => {
            const catInfo = CATEGORIES.find((c) => c.id === item.category);
            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex justify-between items-end mb-2">
                  <span className="text-lg font-bold text-gray-800">
                    {index + 1}. {catInfo?.label || item.category}
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
                
                {/* Progress Bar Container */}
                <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.amount / maxAmount) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${catInfo?.color || "bg-brand-green"}`}
                  />
                </div>
              </motion.div>
            );
          })
        )}
      </div>
      
      <div className="py-6 text-center text-gray-400 text-sm">
        Deslize para voltar &rarr;
      </div>
    </div>
  );
}

