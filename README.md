# Trilhos & Trilhas

Sistema completo para agência de turismo de aventura, composto por uma landing page pública e um painel administrativo.

## Estrutura do Projeto

```
trilhosetrilhas/
├── landing-page/     # Site público (React + Vite)
├── painel-admin/     # Painel administrativo (React + Vite)
└── README.md
```

## Tecnologias

- **Frontend:** React 18 + Vite + Tailwind CSS v4
- **Backend:** Supabase (Database + Auth + Storage)
- **Ícones:** Lucide React
- **Hospedagem:** Vercel (recomendado)

## Funcionalidades

### Landing Page
- Hero carousel com viagens em destaque
- Listagem de viagens disponíveis
- Detalhes completos de cada viagem
- Seção "Sobre Nós" com estatísticas
- Galeria de momentos
- FAQ com accordion
- Integração com WhatsApp
- Newsletter para captação de leads
- Design responsivo e moderno (glassmorphism)

### Painel Admin
- Autenticação segura via Supabase
- CRUD completo de viagens
- Upload de imagens para galeria
- Gerenciamento de configurações do site
- Galeria de momentos
- Dashboard com estatísticas

## Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Conta no Supabase

### Landing Page

```bash
cd landing-page
npm install
cp .env.example .env
# Edite o .env com suas credenciais
npm run dev
```

### Painel Admin

```bash
cd painel-admin
npm install
cp .env.example .env
# Edite o .env com suas credenciais
npm run dev
```

## Variáveis de Ambiente

Veja os arquivos `.env.example` em cada pasta para as variáveis necessárias.

## Deploy

### Vercel (Recomendado)

1. Importe o repositório no Vercel
2. Configure o root directory para `landing-page` ou `painel-admin`
3. Adicione as variáveis de ambiente
4. Deploy!

## Supabase Setup

### Tabelas Necessárias

1. **viagens** - Dados das viagens
2. **galeria_momentos** - Fotos da galeria
3. **configuracoes** - Configurações do site

### Storage Buckets

1. **viagens** - Imagens das viagens
2. **galeria** - Fotos da galeria de momentos

## Licença

Este projeto é proprietário. Todos os direitos reservados.

---

Desenvolvido com React + Supabase
