"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Referral, ReferralStatus } from "@/types";

export default function IndicacoesPage() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "given" | "received">("all");

  useEffect(() => {
    loadReferrals();
  }, []);

  const loadReferrals = async () => {
    try {
      setLoading(true);
      const response = await api.get("/referrals");
      setReferrals(response.data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: ReferralStatus) => {
    try {
      await api.patch(`/referrals/${id}/status`, { status });
      alert("Status atualizado com sucesso!");
      loadReferrals();
    } catch (err: any) {
      alert("Erro ao atualizar status: " + err.message);
    }
  };

  const getStatusBadge = (status: ReferralStatus) => {
    const variants: Record<ReferralStatus, "default" | "warning" | "success" | "destructive"> = {
      [ReferralStatus.PENDING]: "default",
      [ReferralStatus.IN_PROGRESS]: "warning",
      [ReferralStatus.CLOSED]: "success",
      [ReferralStatus.LOST]: "destructive",
    };

    const labels: Record<ReferralStatus, string> = {
      [ReferralStatus.PENDING]: "Pendente",
      [ReferralStatus.IN_PROGRESS]: "Em Andamento",
      [ReferralStatus.CLOSED]: "Fechado",
      [ReferralStatus.LOST]: "Perdido",
    };

    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <Card>
            <CardContent className="pt-6">
              <p className="text-red-600">Erro: {error}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Indicações de Negócio</h1>
            <p className="text-gray-600">Gerencie suas indicações e referências</p>
          </div>
          <div className="flex gap-2">
            <Link href="/membros/indicacoes/nova">
              <Button>Nova Indicação</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">← Voltar</Button>
            </Link>
          </div>
        </div>

        <div className="mb-4 flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            Todas
          </Button>
          <Button
            variant={filter === "given" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("given")}
          >
            Enviadas
          </Button>
          <Button
            variant={filter === "received" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("received")}
          >
            Recebidas
          </Button>
        </div>

        <div className="space-y-4">
          {referrals.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-gray-500">Nenhuma indicação cadastrada ainda.</p>
              </CardContent>
            </Card>
          ) : (
            referrals.map((referral) => (
              <Card key={referral.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">Cliente: {referral.clientName}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">
                        De: {referral.fromMember.name} ({referral.fromMember.company}) →
                        Para: {referral.toMember.name} ({referral.toMember.company})
                      </p>
                    </div>
                    {getStatusBadge(referral.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Descrição</p>
                      <p>{referral.description}</p>
                    </div>
                    {referral.clientContact && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">Contato do Cliente</p>
                        <p>{referral.clientContact}</p>
                      </div>
                    )}
                    {referral.estimatedValue && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">Valor Estimado</p>
                        <p>
                          R${" "}
                          {referral.estimatedValue.toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-500">Data</p>
                      <p>{new Date(referral.createdAt).toLocaleDateString("pt-BR")}</p>
                    </div>
                  </div>

                  {referral.status !== ReferralStatus.CLOSED &&
                    referral.status !== ReferralStatus.LOST && (
                      <div className="flex gap-2">
                        {referral.status === ReferralStatus.PENDING && (
                          <Button
                            onClick={() =>
                              handleUpdateStatus(referral.id, ReferralStatus.IN_PROGRESS)
                            }
                            size="sm"
                          >
                            Iniciar Contato
                          </Button>
                        )}
                        {referral.status === ReferralStatus.IN_PROGRESS && (
                          <>
                            <Button
                              onClick={() => handleUpdateStatus(referral.id, ReferralStatus.CLOSED)}
                              size="sm"
                              variant="default"
                            >
                              Marcar como Fechado
                            </Button>
                            <Button
                              onClick={() => handleUpdateStatus(referral.id, ReferralStatus.LOST)}
                              size="sm"
                              variant="destructive"
                            >
                              Marcar como Perdido
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
