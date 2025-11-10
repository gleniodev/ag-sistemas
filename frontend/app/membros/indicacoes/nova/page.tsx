"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Member } from "@/types";

const referralSchema = z.object({
  fromMemberId: z.string().min(1, "Selecione quem está indicando"),
  toMemberId: z.string().min(1, "Selecione quem vai receber"),
  clientName: z.string().min(3, "Nome do cliente é obrigatório"),
  clientContact: z.string().optional(),
  description: z.string().min(10, "Descrição deve ter no mínimo 10 caracteres"),
  estimatedValue: z.number().optional(),
});

type ReferralFormData = z.infer<typeof referralSchema>;

export default function NovaIndicacaoPage() {
  const router = useRouter();
  const [members, setMembers] = useState<Member[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReferralFormData>({
    resolver: zodResolver(referralSchema),
  });

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      const response = await api.get("/members");
      setMembers(response.data.data);
    } catch (err: any) {
      setError("Erro ao carregar membros: " + err.message);
    }
  };

  const onSubmit = async (data: ReferralFormData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const payload = {
        ...data,
        estimatedValue: data.estimatedValue ? Number(data.estimatedValue) : undefined,
      };

      await api.post("/referrals", payload);
      alert("Indicação criada com sucesso!");
      router.push("/membros/indicacoes");
    } catch (err: any) {
      setError(err.message || "Erro ao criar indicação");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-6">
          <Link href="/membros/indicacoes">
            <Button variant="ghost">← Voltar</Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Nova Indicação de Negócio</CardTitle>
            <CardDescription>
              Crie uma indicação de cliente para outro membro do grupo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fromMemberId">Quem está indicando *</Label>
                <select
                  id="fromMemberId"
                  {...register("fromMemberId")}
                  disabled={isSubmitting}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Selecione...</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.company}
                    </option>
                  ))}
                </select>
                {errors.fromMemberId && (
                  <p className="text-sm text-red-500">{errors.fromMemberId.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="toMemberId">Quem vai receber a indicação *</Label>
                <select
                  id="toMemberId"
                  {...register("toMemberId")}
                  disabled={isSubmitting}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Selecione...</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.company}
                    </option>
                  ))}
                </select>
                {errors.toMemberId && (
                  <p className="text-sm text-red-500">{errors.toMemberId.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="clientName">Nome do Cliente *</Label>
                <Input
                  id="clientName"
                  placeholder="Empresa XYZ Ltda"
                  {...register("clientName")}
                  disabled={isSubmitting}
                />
                {errors.clientName && (
                  <p className="text-sm text-red-500">{errors.clientName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="clientContact">Contato do Cliente</Label>
                <Input
                  id="clientContact"
                  placeholder="(11) 99999-9999 ou email@cliente.com"
                  {...register("clientContact")}
                  disabled={isSubmitting}
                />
                {errors.clientContact && (
                  <p className="text-sm text-red-500">{errors.clientContact.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição da Oportunidade *</Label>
                <textarea
                  id="description"
                  rows={4}
                  placeholder="Descreva a oportunidade de negócio, necessidade do cliente, etc..."
                  {...register("description")}
                  disabled={isSubmitting}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                {errors.description && (
                  <p className="text-sm text-red-500">{errors.description.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedValue">Valor Estimado (R$)</Label>
                <Input
                  id="estimatedValue"
                  type="number"
                  step="0.01"
                  placeholder="10000.00"
                  {...register("estimatedValue", { valueAsNumber: true })}
                  disabled={isSubmitting}
                />
                {errors.estimatedValue && (
                  <p className="text-sm text-red-500">{errors.estimatedValue.message}</p>
                )}
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Criando..." : "Criar Indicação"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
