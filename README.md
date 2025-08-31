# POS Smart System

A **complete Point of Sale (POS) system** with **AI-powered demand forecasting** for minimarkets.

---

## ✨ Features

* 🏪 Multi-store management
* 📦 Smart inventory with batch tracking
* 💳 Multiple payment methods (Cash, Card, QRIS)
* 🤖 AI demand forecasting
* 📱 Mobile app for cashiers
* 🌐 Web dashboard for management

---

## 🛠 Tech Stack

* **Backend**: Node.js + Express + TypeScript
* **Database**: PostgreSQL + Prisma ORM
* **Web Dashboard**: Next.js 14 + Tailwind CSS
* **Mobile App**: Flutter
* **AI Service**: Python + FastAPI
* **Cache**: Redis

---

## 🚀 Quick Start

### Prerequisites

* Node.js 20+
* PostgreSQL 14+
* pnpm
* Redis

### Installation

1. Clone repository:

   ```bash
   git clone <your-repo-url>
   cd pos-smart-system
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Setup database:

   ```bash
   cd packages/database
   cp .env.example .env
   # Edit .env with your database credentials
   npx prisma migrate dev
   ```

4. Start development servers:

   ```bash
   # API Server (port 3001)
   cd apps/api
   pnpm run dev

   # Web Dashboard (port 3000)
   cd apps/web
   pnpm run dev
   ```

---

## 📂 Project Structure

```
pos-smart-system/
├── apps/
│   ├── web/                 # Next.js admin dashboard
│   ├── mobile-flutter/      # Flutter mobile app
│   ├── api/                 # Express.js API server
│   └── ai-service/          # Python ML service
├── packages/
│   ├── database/            # Prisma schema & migrations
│   ├── shared/              # Shared utilities & types
│   ├── ui-web/              # Shared web components
│   └── auth/                # Authentication utilities
└── docs/                    # Documentation
```

---

## 🧑‍💻 Development

* API Docs → [http://localhost:3001/api/v1](http://localhost:3001/api/v1)
* Web Dashboard → [http://localhost:3000](http://localhost:3000)
* Database Studio → `npx prisma studio`

---

## 📜 License

MIT

---

## 📦 Root Package Scripts

Update `package.json`:

```json
{
  "scripts": {
    "dev": "concurrently \"cd apps/api && pnpm dev\" \"cd apps/web && pnpm dev\"",
    "build": "pnpm run build:api && pnpm run build:web",
    "build:api": "cd apps/api && pnpm build",
    "build:web": "cd apps/web && pnpm build",
    "db:migrate": "cd packages/database && npx prisma migrate dev",
    "db:studio": "cd packages/database && npx prisma studio",
    "db:generate": "cd packages/database && npx prisma generate"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

Install `concurrently`:

```bash
pnpm add -D concurrently
```