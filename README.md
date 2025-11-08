# MSEB Employees Co-op Credit Society Portal (msebhosoc.com)

This is a complete redesign and modernization of the official website for the MSEB Employees Co-operative Credit Society Ltd. The project replaces the original table-based layout with a modern, high-performance web application built on a Turborepo monorepo.

## 🌟 Key Features

* **Public Website:** A clean, professional, and responsive public-facing website.
* **User Portal:** A secure dashboard for members to:
    * View transaction history.
    * Track user activity (logins, password changes, etc.).
    * Chat with an admin for support.
* **Admin Dashboard:** A portal for staff to:
    * Manage users.
    * Respond to chats.
    * Export user details to Excel.
* **Multi-language Support:** Fully internationalized, with **English** and **Marathi (मराठी)**.
* **Modern Tech Stack:** Built with Next.js, React, and Supabase (PostgreSQL).

## 🛠️ Tech Stack

* **Monorepo:** [Turborepo](https://turbo.build/repo)
* **Package Manager:** [pnpm](https://pnpm.io/)
* **Framework:** [Next.js](https://nextjs.org/) (for all applications)
* **Database & Auth:** [Supabase](https://supabase.com/)
* **UI:** React, Tailwind CSS, (ShadCN TBD)
* **Internationalization (i18n):** TBD (e.g., `i18next`)

---

## 🏗️ Monorepo Structure

This project uses a monorepo to manage shared code and separate applications.

* `apps/public`: The main public-facing website (`msebhosoc.com`).
* `apps/portal`: The secure member dashboard (`portal.msebhosoc.com`).
* `apps/admin`: The secure admin dashboard (`admin.msebhosoc.com`).
* `apps/backend`: Shared serverless functions or API logic (e.g., Excel export).
* `packages/ui`: Shared React components (Buttons, Cards, etc.) used by all apps.
* `packages/lib`: Shared utility functions (e.g., Supabase client, i18n config).
* `packages/types`: Shared TypeScript types and interfaces.
* `packages/config`: Shared configurations (ESLint, TypeScript, Tailwind).

---

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/en/) (v18+ recommended)
* [pnpm](https://pnpm.io/installation)

### 1. Clone the Repository

```bash
git clone [https://github.com/THEHARSHALCHAUDHARI/mseb-portal.git](https://github.com/THEHARSHALCHAUDHARI/mseb-portal.git)
cd mseb-portal
```

### 2. Install Dependencies

Install all dependencies for all apps and packages.

```bash
pnpm install
```

### 3. Set Up Environment Variables

You will need to create a `.env` file in each of the `apps` folders (`public`, `portal`, `admin`). At a minimum, these will require Supabase keys.

Create a file at `apps/portal/.env`:

```env
# Get these from your Supabase project settings
NEXT_PUBLIC_SUPABASE_URL="YOUR_SUPABASE_URL"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

### 4. Run the Development Server

This command will run all applications simultaneously.

```bash
pnpm run dev
```

* **Public Site:** `http://localhost:3000`
* **User Portal:** `http://localhost:3001`
* **Admin Portal:** `http://localhost:3002`