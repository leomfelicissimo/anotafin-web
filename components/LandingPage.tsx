"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Users, Zap, Target } from "lucide-react";
import { LoginScreen } from "./auth/LoginScreen";

export function LandingPage() {
  const [showLogin, setShowLogin] = useState(false);

  if (showLogin) {
    return <LoginScreen />;
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-brand-green-light/30 via-brand-blue-light/20 to-brand-yellow-light/20">
      {/* Hero Section */}
      <div className="px-6 pt-12 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <img
              src="/anotadin-logo.png"
              alt="Anotafin Logo"
              className="w-32 h-32 object-contain drop-shadow-lg"
            />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight"
          >
            O jeito mais fácil de saber{" "}
            <span className="text-brand-green">para onde o dinheiro está indo</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed"
          >
            Simples, rápido e objetivo. Sem enrolação. Registre seus gastos diariamente e tenha visibilidade completa do dinheiro da sua família.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button
              onClick={() => setShowLogin(true)}
              className="w-full sm:w-auto px-8 py-4 bg-brand-green text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              Começar Gratuitamente
              <ArrowRight size={20} />
            </button>
            <div className="text-sm text-gray-500">
              Sem cartão de crédito • Cancele quando quiser
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-16 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12"
          >
            Feito para famílias que querem{" "}
            <span className="text-brand-green">melhorar a vida financeira</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 bg-brand-green-light rounded-2xl flex items-center justify-center mb-4">
                <Zap size={24} className="text-brand-green" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Simples e Rápido</h3>
              <p className="text-gray-600">
                Sem conceitos complicados. Apenas registre seus gastos e veja para onde o dinheiro está indo.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 bg-brand-blue-light rounded-2xl flex items-center justify-center mb-4">
                <Users size={24} className="text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Para Casais</h3>
              <p className="text-gray-600">
                Compartilhe o lançamento de gastos e tenham a mesma visão do dinheiro familiar.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 bg-brand-yellow-light rounded-2xl flex items-center justify-center mb-4">
                <Target size={24} className="text-brand-yellow" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">100% Objetivo</h3>
              <p className="text-gray-600">
                Sem gráficos complexos, sem acesso a bancos. Apenas o essencial para você ter controle.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Screenshots Section */}
      <div className="px-6 py-16 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4"
          >
            Veja o Anotafin em Ação
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 mb-12 text-lg"
          >
            Interface simples e intuitiva para você ter controle total dos seus gastos
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Screenshot 1: Criação de conta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden"
            >
              <img
                src="/crie-conta-facilmente.png"
                alt="Criação de conta fácil e rápida"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Criação de Conta</h3>
              <p className="text-sm text-gray-600">
                Comece em segundos. Cadastro simples e rápido.
              </p>
            </motion.div>

            {/* Screenshot 2: Anotação de despesas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden"
            >
              <img
                src="/anote-despesas-mes-a-mes.png"
                alt="Anote despesas mês a mês"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Anote Despesas</h3>
              <p className="text-sm text-gray-600">
                Registre seus gastos de forma rápida e organizada.
              </p>
            </motion.div>

            {/* Screenshot 3: Categorização */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden"
            >
              <img
                src="/anote-despesas-facilmente.png"
                alt="Categorização de despesas"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Categorização</h3>
              <p className="text-sm text-gray-600">
                Organize por categorias: Mercado, Restaurante, Transporte e mais.
              </p>
            </motion.div>

            {/* Screenshot 4: Acompanhamento do mês */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden"
            >
              <img
                src="/acompanhe-despesas-do-mes.png"
                alt="Acompanhe despesas do mês"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Visão do Mês</h3>
              <p className="text-sm text-gray-600">
                Veja o total gasto no mês e suas despesas recentes.
              </p>
            </motion.div>

            {/* Screenshot 5: Histórico anual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden"
            >
              <img
                src="/tenha-uma-visao-do-ano.png"
                alt="Histórico completo de despesas"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Histórico Completo</h3>
              <p className="text-sm text-gray-600">
                Acompanhe seus gastos mês a mês ao longo do ano.
              </p>
            </motion.div>

            {/* Screenshot 6: Ranking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden"
            >
              <img
                src="/veja-um-ranking-dos-maiores-gastos.png"
                alt="Ranking dos maiores gastos"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Ranking de Gastos</h3>
              <p className="text-sm text-gray-600">
                Descubra onde você mais gasta e tenha insights valiosos.
              </p>
            </motion.div>

            {/* Screenshot 7: Multiacesso */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 overflow-hidden md:col-span-2 lg:col-span-1"
            >
              <img
                src="/multiacesso-casal.png"
                alt="Multiacesso para casais e famílias"
                className="w-full h-auto rounded-2xl"
              />
              <h3 className="text-lg font-bold text-foreground mt-4 mb-2">Para Casais</h3>
              <p className="text-sm text-gray-600">
                Compartilhe com seu parceiro e tenham visão unificada dos gastos.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4"
          >
            Planos e Funcionalidades
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 mb-12 text-lg"
          >
            Comece gratuitamente e desbloqueie todas as funcionalidades por apenas{" "}
            <span className="font-bold text-brand-green">R$ 19,90 por mês</span>
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 shadow-sm border-2 border-gray-200"
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">Gratuito</h3>
                <div className="text-4xl font-bold text-brand-green mb-1">R$ 0</div>
                <div className="text-gray-500">para sempre</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-brand-green mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Cadastro de gastos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-brand-green mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Visão Geral do Mês</span>
                </li>
              </ul>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-brand-green to-green-600 rounded-3xl p-6 shadow-xl border-2 border-brand-green relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-yellow text-gray-800 px-4 py-1 rounded-full text-sm font-bold">
                Mais Popular
              </div>
              <div className="text-center mb-6 mt-4">
                <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
                <div className="text-4xl font-bold text-white mb-1">R$ 19,90</div>
                <div className="text-green-100">por mês</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white">Todas as funcionalidades gratuitas</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white">Convidar membros da família</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white">Ranking de Maiores Gastos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white">Visão Geral do Ano</span>
                </li>
              </ul>
              <button
                onClick={() => setShowLogin(true)}
                className="w-full mt-6 py-3 bg-white text-brand-green rounded-xl font-bold hover:bg-gray-100 transition-colors"
              >
                Começar Agora
              </button>
            </motion.div>

            {/* Future Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-sm border-2 border-gray-200 opacity-75"
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">Em Breve</h3>
                <div className="text-sm text-gray-500 mb-4">Funcionalidades futuras</div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-500">Exportar para Planilha</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-500">Assistente de Finanças</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={20} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-500">Sugestões de Economia</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="px-6 py-16 bg-brand-green-light/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Com a economia que você vai ter, o investimento vai valer a pena
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Comece hoje mesmo e tenha visibilidade completa do dinheiro da sua família
          </p>
          <button
            onClick={() => setShowLogin(true)}
            className="px-8 py-4 bg-brand-green text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            Começar Gratuitamente
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
