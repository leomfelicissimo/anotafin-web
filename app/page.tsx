"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HomeView } from "@/components/HomeView";
import { RankingView } from "@/components/RankingView";
import { ExpensesHistoryView } from "@/components/ExpensesHistoryView";
import { LandingPage } from "@/components/LandingPage";
import { useAuth } from "@/app/context/AuthContext";
import { Settings, LogOut, History, TrendingUp, Home, Plus, X } from "lucide-react";
import { InvitationManager } from "@/components/InvitationManager";
import { AddExpenseForm } from "@/components/AddExpenseForm";

type View = "home" | "ranking" | "history" | "settings";

export default function Page() {
  const [view, setView] = useState<View>("home");
  const [showSettings, setShowSettings] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { user, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-gray-400">Carregando...</div>
      </div>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleSwipe = (direction: "left" | "right") => {
    if (showSettings) return;
    
    if (direction === "left") {
      if (view === "home") setView("ranking");
      else if (view === "ranking") setView("history");
    } else {
      if (view === "history") setView("ranking");
      else if (view === "ranking") setView("home");
    }
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-background fixed inset-0">
      {/* Settings Overlay */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 z-50 bg-white overflow-y-auto"
          >
            <div className="pt-12 pb-8 px-6">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
                <button
                  onClick={() => setShowSettings(false)}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <X size={24} className="text-gray-500" />
                </button>
              </div>
              <InvitationManager />
              <div className="mt-8 pt-8 border-t border-gray-200">
                <button
                  onClick={signOut}
                  className="w-full h-12 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2"
                >
                  <LogOut size={20} />
                  Sair
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Views */}
      <AnimatePresence initial={false} mode="popLayout">
        {view === "home" && (
          <motion.div
            key="home"
            className="absolute inset-0 w-full h-full"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                handleSwipe("left");
              }
            }}
          >
            <HomeView />
          </motion.div>
        )}

        {view === "ranking" && (
          <motion.div
            key="ranking"
            className="absolute inset-0 w-full h-full"
            initial={{ x:  view === "ranking" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: view === "ranking" ? "100%" : "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe > swipeConfidenceThreshold) {
                handleSwipe("right");
              } else if (swipe < -swipeConfidenceThreshold) {
                handleSwipe("left");
              }
            }}
          >
            <RankingView />
          </motion.div>
        )}

        {view === "history" && (
          <motion.div
            key="history"
            className="absolute inset-0 w-full h-full"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe > swipeConfidenceThreshold) {
                handleSwipe("right");
              }
            }}
          >
            <ExpensesHistoryView />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      {!showSettings && (
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 safe-area-bottom">
          <div className="flex justify-around items-center relative">
            <button
              onClick={() => setView("home")}
              className={`flex flex-col items-center gap-1 p-2 ${view === "home" ? "text-brand-green" : "text-gray-400"}`}
            >
              <Home size={24} />
              <span className="text-xs font-medium">Início</span>
            </button>
            <button
              onClick={() => setView("ranking")}
              className={`flex flex-col items-center gap-1 p-2 ${view === "ranking" ? "text-brand-green" : "text-gray-400"}`}
            >
              <TrendingUp size={24} />
              <span className="text-xs font-medium">Ranking</span>
            </button>
            
            {/* Add Expense Button - Highlighted in the middle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsAdding(true)}
              className="relative -mt-8 w-16 h-16 bg-brand-green rounded-full shadow-lg flex items-center justify-center text-white z-10"
            >
              <Plus size={32} strokeWidth={3} />
            </motion.button>
            
            <button
              onClick={() => setView("history")}
              className={`flex flex-col items-center gap-1 p-2 ${view === "history" ? "text-brand-green" : "text-gray-400"}`}
            >
              <History size={24} />
              <span className="text-xs font-medium">Histórico</span>
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="flex flex-col items-center gap-1 p-2 text-gray-400"
            >
              <Settings size={24} />
              <span className="text-xs font-medium">Config</span>
            </button>
          </div>
        </div>
      )}

      {/* Add Expense Modal/Overlay */}
      <AnimatePresence>
        {isAdding && (
          <AddExpenseForm onClose={() => setIsAdding(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
