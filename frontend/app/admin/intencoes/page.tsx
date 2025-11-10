"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Intention, IntentionStatus } from "@/types";
import { FiLogOut } from "react-icons/fi";

export default function AdminIntencoesPage() {
  const router = useRouter();
  const [intentions, setIntentions] = useState<Intention[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Verificar se está autenticado
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }

    loadIntentions();
  }, [router]);

  const loadIntentions = async () => {
    try {
      setLoading(true);
      const response = await api.get("/intentions");
      setIntentions(response.data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const response = await api.patch(`/intentions/${id}/approve`);
      const { invitation } = response.data.data;

      const inviteLink = `${window.location.origin}/cadastro/${invitation.token}`;
      const message = `Intenção aprovada com sucesso!\n\nToken de convite: ${invitation.token}\n\nLink de cadastro:\n${inviteLink}\n\nVálido até: ${new Date(invitation.expiresAt).toLocaleString('pt-BR')}\n\nEm produção, este link seria enviado por email.`;

      alert(message);

      // Copiar link para clipboard
      navigator.clipboard.writeText(inviteLink).then(() => {
        console.log('Link copiado para área de transferência!');
      });

      loadIntentions();
    } catch (err: any) {
      alert("Erro ao aprovar: " + err.message);
    }
  };

  const handleReject = async (id: string) => {
    if (!confirm("Tem certeza que deseja rejeitar esta intenção?")) return;

    try {
      await api.patch(`/intentions/${id}/reject`);
      alert("Intenção rejeitada.");
      loadIntentions();
    } catch (err: any) {
      alert("Erro ao rejeitar: " + err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  };

  const getStatusBadge = (status: IntentionStatus) => {
    const variants: Record<IntentionStatus, "default" | "success" | "destructive"> = {
      [IntentionStatus.PENDING]: "default",
      [IntentionStatus.APPROVED]: "success",
      [IntentionStatus.REJECTED]: "destructive",
    };

    const labels: Record<IntentionStatus, string> = {
      [IntentionStatus.PENDING]: "Pendente",
      [IntentionStatus.APPROVED]: "Aprovada",
      [IntentionStatus.REJECTED]: "Rejeitada",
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
              <p className="text-sm text-gray-500 mt-2">
                Certifique-se de que a variável NEXT_PUBLIC_ADMIN_SECRET está configurada.
              </p>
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
            <h1 className="text-3xl font-bold">Gestão de Intenções</h1>
            <p className="text-gray-600">Aprove ou rejeite intenções de participação</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleLogout}>
              <FiLogOut className="mr-2" />
              Sair
            </Button>
            <Link href="/">
              <Button variant="outline">← Voltar</Button>
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {intentions.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-gray-500">Nenhuma intenção cadastrada ainda.</p>
              </CardContent>
            </Card>
          ) : (
            intentions.map((intention) => (
              <Card key={intention.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{intention.name}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">{intention.company}</p>
                    </div>
                    {getStatusBadge(intention.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Email</p>
                      <p>{intention.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Telefone</p>
                      <p>{intention.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Data</p>
                      <p>{new Date(intention.createdAt).toLocaleDateString("pt-BR")}</p>
                    </div>
                  </div>

                  {intention.status === IntentionStatus.PENDING && (
                    <div className="flex gap-2">
                      <Button onClick={() => handleApprove(intention.id)} size="sm">
                        Aprovar
                      </Button>
                      <Button
                        onClick={() => handleReject(intention.id)}
                        variant="destructive"
                        size="sm"
                      >
                        Rejeitar
                      </Button>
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
