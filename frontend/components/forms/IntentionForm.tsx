"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import * as z from "zod";
import api from "@/lib/api";
import { FiUser, FiMail, FiPhone, FiBriefcase, FiCheckCircle, FiLoader } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const intentionSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone deve ter no mínimo 10 dígitos"),
  company: z.string().min(2, "Empresa deve ter no mínimo 2 caracteres"),
});

type IntentionFormData = z.infer<typeof intentionSchema>;

export function IntentionForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IntentionFormData>({
    resolver: zodResolver(intentionSchema),
  });

  const onSubmit = async (data: IntentionFormData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      await api.post("/intentions", data);

      setSuccess(true);
      setTimeout(() => {
        router.push("/");
      }, 4000);
    } catch (err: any) {
      setError(err.message || "Erro ao enviar intenção");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-0 shadow-2xl bg-white">
          <CardContent className="pt-12 pb-12">
            <div className="text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"
              >
                <FiCheckCircle className="w-10 h-10 text-green-600" />
              </motion.div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Intenção Enviada!
                </h2>
                <p className="text-lg text-gray-600">
                  Recebemos sua solicitação com sucesso
                </p>
              </div>

              <Alert variant="success" className="text-left">
                <FiMail className="h-5 w-5" />
                <AlertTitle>Próximos Passos</AlertTitle>
                <AlertDescription className="space-y-2 mt-2">
                  <p>✓ Nossa equipe irá analisar sua intenção</p>
                  <p>✓ Você receberá um email com o resultado</p>
                  <p>✓ Se aprovado, enviare mos um link para completar seu cadastro</p>
                </AlertDescription>
              </Alert>

              <p className="text-sm text-gray-500">
                Redirecionando para a página inicial...
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 shadow-2xl bg-white">
        <CardHeader className="space-y-3 pb-8">
          <CardTitle className="text-3xl">Preencha seus Dados</CardTitle>
          <CardDescription className="text-base">
            Todos os campos são obrigatórios. Suas informações serão analisadas pela nossa equipe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Nome */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium">
                Nome Completo *
              </Label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="name"
                  placeholder="João Silva"
                  className="pl-10 h-12 text-base"
                  {...register("name")}
                  disabled={isSubmitting}
                />
              </div>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 flex items-center gap-1"
                >
                  ⚠ {errors.name.message}
                </motion.p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-medium">
                Email *
              </Label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  placeholder="joao.silva@empresa.com"
                  className="pl-10 h-12 text-base"
                  {...register("email")}
                  disabled={isSubmitting}
                />
              </div>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 flex items-center gap-1"
                >
                  ⚠ {errors.email.message}
                </motion.p>
              )}
            </div>

            {/* Telefone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-medium">
                Telefone *
              </Label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  className="pl-10 h-12 text-base"
                  {...register("phone")}
                  disabled={isSubmitting}
                />
              </div>
              {errors.phone && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 flex items-center gap-1"
                >
                  ⚠ {errors.phone.message}
                </motion.p>
              )}
            </div>

            {/* Empresa */}
            <div className="space-y-2">
              <Label htmlFor="company" className="text-base font-medium">
                Empresa *
              </Label>
              <div className="relative">
                <FiBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="company"
                  placeholder="Minha Empresa Ltda"
                  className="pl-10 h-12 text-base"
                  {...register("company")}
                  disabled={isSubmitting}
                />
              </div>
              {errors.company && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 flex items-center gap-1"
                >
                  ⚠ {errors.company.message}
                </motion.p>
              )}
            </div>

            {/* Error Alert */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Alert variant="destructive">
                  <AlertDescription className="flex items-center gap-2">
                    <span className="text-lg">⚠</span>
                    {error}
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <FiLoader className="mr-2 h-5 w-5 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  Enviar Intenção
                  <FiCheckCircle className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>

            <p className="text-center text-sm text-gray-500">
              Ao enviar, você concorda em compartilhar suas informações com nossa equipe
            </p>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
