#!/bin/bash

echo "Setup - Plataforma de Networking"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERRO: Node.js não encontrado. Por favor, instale Node.js 18+ primeiro."
    exit 1
fi

echo "OK: Node.js $(node -v) encontrado"

# Check if PostgreSQL is installed or Docker
if ! command -v psql &> /dev/null && ! command -v docker &> /dev/null; then
    echo "ERRO: PostgreSQL ou Docker não encontrados."
    echo "   Instale PostgreSQL 14+ ou Docker para continuar."
    exit 1
fi

echo "OK: Banco de dados disponível"
echo ""

# Setup Backend
echo "Instalando dependências do backend..."
cd backend
cp .env.example .env
npm install
echo "OK: Backend configurado"
echo ""

# Setup Frontend
echo "Instalando dependências do frontend..."
cd ../frontend
cp .env.example .env.local
npm install
echo "OK: Frontend configurado"
echo ""

# Instructions
echo "Setup concluído!"
echo ""
echo "Próximos passos:"
echo ""
echo "1. Configure o banco de dados:"
echo "   - Com Docker: docker-compose up -d"
echo "   - Sem Docker: createdb networking_platform"
echo ""
echo "2. Edite os arquivos .env se necessário:"
echo "   - backend/.env"
echo "   - frontend/.env.local"
echo ""
echo "3. Inicie o backend:"
echo "   cd backend && npm run start:dev"
echo ""
echo "4. Em outro terminal, inicie o frontend:"
echo "   cd frontend && npm run dev"
echo ""
echo "5. Acesse: http://localhost:3000"
echo ""
