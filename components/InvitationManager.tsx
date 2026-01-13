"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/app/context/AuthContext";
import { UserPlus, Check } from "lucide-react";

interface Invitation {
  id: string;
  familyId: string;
  email: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export function InvitationManager() {
  const { user, familyId } = useAuth();
  const [sentInvitations, setSentInvitations] = useState<Invitation[]>([]);
  const [pendingInvitations, setPendingInvitations] = useState<Invitation[]>([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInvitations = useCallback(async () => {
    if (!familyId || !user?.email) return;

    try {
      // Load sent invitations
      const sentResponse = await fetch(`/api/invitations?familyId=${familyId}`);
      const sentData = await sentResponse.json();
      if (sentData.invitations) {
        setSentInvitations(sentData.invitations);
      }

      // Load pending invitations for current user
      const pendingResponse = await fetch(`/api/invitations?email=${user.email}`);
      const pendingData = await pendingResponse.json();
      if (pendingData.invitations) {
        setPendingInvitations(pendingData.invitations);
      }
    } catch (error) {
      console.error("Error loading invitations:", error);
    }
  }, [familyId, user?.email]);

  useEffect(() => {
    loadInvitations();
  }, [loadInvitations]);

  const sendInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!familyId || !email || !user) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          familyId,
          email: email.toLowerCase(),
          userId: user.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erro ao enviar convite");
      } else {
        setEmail("");
        loadInvitations();
      }
    } catch (error) {
      setError("Erro ao enviar convite");
    } finally {
      setLoading(false);
    }
  };

  const acceptInvitation = async (invitationId: string) => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/invitations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId,
          userId: user.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erro ao aceitar convite");
      } else {
        // Reload page to update family context
        window.location.reload();
      }
    } catch (error) {
      setError("Erro ao aceitar convite");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Convidar Familiar</h2>

      {error && (
        <div className="p-3 bg-red-100 text-red-700 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Send Invitation */}
      <form onSubmit={sendInvitation} className="space-y-3">
        <input
          type="email"
          placeholder="Email do familiar"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-white text-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
        />
        <button
          type="submit"
          disabled={loading || !email}
          className="w-full h-12 bg-brand-blue text-white rounded-2xl font-bold disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <UserPlus size={20} />
          Enviar Convite
        </button>
      </form>

      {/* Pending Invitations Received */}
      {pendingInvitations.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Convites Pendentes</h3>
          <div className="space-y-2">
            {pendingInvitations.map((inv) => (
              <motion.div
                key={inv.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-200"
              >
                <div>
                  <p className="font-semibold">Convite recebido</p>
                  <p className="text-sm text-gray-500">De uma família</p>
                </div>
                <button
                  onClick={() => acceptInvitation(inv.id)}
                  disabled={loading}
                  className="p-2 bg-brand-green text-white rounded-full disabled:opacity-50"
                >
                  <Check size={20} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Sent Invitations */}
      {sentInvitations.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Convites Enviados</h3>
          <div className="space-y-2">
            {sentInvitations.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-200"
              >
                <div>
                  <p className="font-semibold">{inv.email}</p>
                  <p className="text-sm text-gray-500">
                    {inv.status === "pending" ? "Pendente" : "Aceito"}
                  </p>
                </div>
                {inv.status === "pending" && (
                  <div className="w-3 h-3 bg-brand-yellow rounded-full" />
                )}
                {inv.status === "accepted" && (
                  <div className="w-3 h-3 bg-brand-green rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
