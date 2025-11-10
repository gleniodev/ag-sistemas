"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiUsers,
  FiSettings,
  FiTrendingUp,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: <FiCheckCircle className="w-6 h-6" />,
    title: "Aprovação Simplificada",
    description: "Sistema inteligente de aprovação de novos membros",
  },
  {
    icon: <FiTrendingUp className="w-6 h-6" />,
    title: "Indicações de Negócio",
    description: "Gerencie e acompanhe todas as indicações em tempo real",
  },
  {
    icon: <FiUsers className="w-6 h-6" />,
    title: "Networking Eficiente",
    description: "Conecte-se com outros membros e expanda sua rede",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Sistema em produção
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Plataforma de
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Networking
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Conecte-se, cresça e gere negócios com nossa plataforma completa de
            gestão de networking
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/intencao">
              <Button
                size="lg"
                className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
              >
                Começar Agora
                <FiArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link href="/membros/indicacoes">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Explorar Plataforma
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Features Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Action Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants}>
            <Card className="group hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-blue-500 shadow-lg hover:shadow-2xl bg-white">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <FiUsers className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">Junte-se ao Grupo</CardTitle>
                <CardDescription className="text-base mt-2">
                  Manifeste sua intenção de participar e faça parte da nossa
                  comunidade
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/intencao">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg py-6 shadow-md">
                    Quero Participar
                    <FiArrowRight className="ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="group hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-purple-500 shadow-lg hover:shadow-2xl bg-white">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <FiSettings className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">Área Administrativa</CardTitle>
                <CardDescription className="text-base mt-2">
                  Gerencie intenções, aprove membros e administre o grupo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin/login">
                  <Button
                    variant="secondary"
                    className="w-full bg-gradient-to-r from-purple-100 to-purple-200 hover:from-purple-200 hover:to-purple-300 text-purple-900 text-lg py-6 shadow-md border-2 border-purple-300"
                  >
                    Acessar Admin
                    <FiArrowRight className="ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="group hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-green-500 shadow-lg hover:shadow-2xl bg-white">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <FiTrendingUp className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">Área de Membros</CardTitle>
                <CardDescription className="text-base mt-2">
                  Crie indicações, acompanhe negócios e expanda sua rede
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/membros/indicacoes">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-green-500 text-green-700 hover:bg-green-50 text-lg py-6 shadow-md"
                  >
                    Área de Membros
                    <FiArrowRight className="ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: "100%", label: "Funcional" },
              { value: "SOLID", label: "Princípios" },
              { value: "15+", label: "Endpoints" },
              { value: "Docker", label: "Ready" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-sm text-gray-500">
            Desenvolvido por{" "}
            <span className="text-blue-500">Glenio Anderson</span> usando NestJS
            • React • Next.js • PostgreSQL
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Teste Técnico para AG Sistemas • Fullstack Developer Pleno
          </p>
        </motion.div>
      </div>
    </div>
  );
}
