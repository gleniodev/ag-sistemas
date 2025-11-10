"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft, FiUsers, FiMail, FiPhone, FiBriefcase } from "react-icons/fi";
import { IntentionForm } from "@/components/forms/IntentionForm";
import { Button } from "@/components/ui/button";

export default function IntencaoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/">
            <Button variant="ghost" className="group">
              <FiArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
              Voltar para Home
            </Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Left Column - Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <FiUsers className="w-4 h-4" />
                Intenção de Participação
              </div>

              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Faça Parte da Nossa
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Comunidade</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Manifeste sua intenção de participar do nosso grupo de networking e expanda suas oportunidades de negócios.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                  <FiUsers className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    Processo Simples
                  </h3>
                  <p className="text-gray-600">
                    Preencha o formulário e aguarde a aprovação da nossa equipe administrativa.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 flex-shrink-0">
                  <FiMail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    Convite por Email
                  </h3>
                  <p className="text-gray-600">
                    Após aprovação, você receberá um convite por email para completar seu cadastro.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                  <FiBriefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    Comece a Networkar
                  </h3>
                  <p className="text-gray-600">
                    Conecte-se com outros membros, crie indicações e expanda seus negócios.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-lg text-blue-900 mb-2">
                O que acontece depois?
              </h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Nossa equipe analisa sua intenção
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Você recebe um email de confirmação
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Complete seu cadastro através do link
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  Bem-vindo ao grupo!
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <IntentionForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
