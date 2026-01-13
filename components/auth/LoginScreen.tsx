"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";

export function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, user } = useAuth();
  const router = useRouter();

  // Redirect if user becomes authenticated
  useEffect(() => {
    if (user && loading) {
      setLoading(false);
      router.push("/");
    }
  }, [user, loading, router]);

  // Safety timeout: if loading for too long without user, reset
  useEffect(() => {
    if (loading && !user) {
      const timeout = setTimeout(() => {
        setLoading(false);
        if (!error) {
          setError("Tempo de espera excedido. Verifique sua conexão e tente novamente.");
        }
      }, 8000); // 8 seconds timeout

      return () => clearTimeout(timeout);
    }
  }, [loading, user, error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        const { error, data } = await signUp(email, password);
        
        if (error) {
          setError(error.message);
          setLoading(false);
          return;
        }
        
        // Check if email confirmation is required
        if (data?.user && !data.session) {
          setError("Conta criada! Verifique seu email para confirmar antes de fazer login.");
          setLoading(false);
          // Switch to login mode after showing message
          setTimeout(() => {
            setIsSignUp(false);
            setEmail(""); // Clear email for login
          }, 2000);
          return;
        }
        
        if (data?.session) {
          // User is immediately signed in (email confirmation disabled)
          // Auth state will update via onAuthStateChange, useEffect will handle redirect
          // Don't set loading to false here, let useEffect handle it
          return;
        }
        
        // Fallback: if we get here, something unexpected happened
        setError("Conta criada, mas houve um problema. Tente fazer login.");
        setLoading(false);
      } else {
        const { error } = await signIn(email, password);
        
        if (error) {
          setError(error.message);
          setLoading(false);
        }
        // If no error, auth state will update via onAuthStateChange
        // useEffect will handle redirect when user is set
      }
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "Erro inesperado. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <img
              src="/anotadin-logo.png"
              alt="Anotadin Logo"
              className="w-32 h-32 object-contain drop-shadow-lg"
            />
          </motion.div>
        </div>
        
        <h1 className="text-4xl font-bold text-foreground mb-2 text-center">
          Anotadin
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Controle de gastos para casais
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-4 rounded-2xl border border-gray-200 bg-white text-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-4 rounded-2xl border border-gray-200 bg-white text-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm text-center"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-brand-green text-white rounded-2xl font-bold text-lg shadow-lg disabled:opacity-50"
          >
            {loading ? "Carregando..." : isSignUp ? "Criar Conta" : "Entrar"}
          </button>
        </form>

        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="w-full mt-4 text-gray-500 text-center"
        >
          {isSignUp
            ? "Já tem conta? Entrar"
            : "Não tem conta? Criar conta"}
        </button>
      </motion.div>
    </div>
  );
}

