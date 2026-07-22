# Wavespace - Premium SaaS Client Dashboard

## Overview
Wavespace is a premium, full-stack SaaS application designed for a content writing business. It serves as a comprehensive client portal where users can request, track, and approve high-converting copy, manage their billing, track time, and handle client details.

The application is built with a focus on **high-end, modern design aesthetics** (glassmorphism, micro-animations, vibrant gradients) and **production-ready authentication**.

## Technology Stack
*   **Framework**: Next.js 14 (App Router)
*   **Styling**: Tailwind CSS
*   **Animations**: Framer Motion
*   **Authentication & Database**: Supabase (SSR)
*   **Icons**: Lucide React
*   **Data Visualization**: Recharts
*   **Notifications**: Sonner (Toast notifications)

---

## What We've Built So Far

### 1. Premium Landing Page (`app/page.tsx`)
*   **Glassmorphic Navbar**: Floating capsule design with smooth scroll behavior.
*   **Interactive Dashboard Mockup**: A highly realistic, CSS-only representation of the actual dashboard UI built directly into the hero section.
*   **Features & Pricing**: 3-tier pricing tables and feature grid grids.

### 2. Secure Supabase Authentication
*   **Middleware**: Configured in `middleware.ts` to protect all `/(dashboard)` routes. Unauthenticated users are strictly redirected to `/login`.
*   **Auth Flow**: 
    *   **Signup**: Generates a Magic Link via Supabase.
    *   **Callback**: `app/auth/callback/route.ts` intercepts the Magic Link, exchanges the code for a secure SSR session, and redirects to `/verify-success`.
    *   **Login**: Standard password authentication via Supabase.
    *   **Logout**: Functional logout integrated into the Dashboard avatar dropdown.

### 3. Fully-Fleshed Dashboard UI
The entire dashboard shell (`app/(dashboard)/*`) has been built out with stunning, production-ready interfaces. *Note: Data is currently mocked, but all interactive buttons are wired to `sonner` toasts.*
*   **Dynamic Sidebar**: Uses `usePathname` to actively highlight the current route.
*   **Dashboard (`/dashboard`)**: Features top-level metric cards and an interactive `recharts` AreaChart for Revenue tracking.
*   **Orders (`/orders` & `/orders/new`)**: Data tables for tracking orders, and a complete form for submitting new content requests.
*   **Clients (`/clients`)**: A comprehensive table showing active clients, projects, revenue, and status badges.
*   **Time Tracking (`/time`)**: Shows billable vs. non-billable hours with recent entry logs.
*   **Billing (`/billing`)**: Displays the active subscription plan and downloadable invoice history.
*   **Settings (`/settings`)**: A robust panel for managing profiles, avatars, and notification preferences.

---

## Instructions for Future AI Models

If you are picking up this project, the frontend UI and Authentication flows are **complete**. Your primary focus should be on backend integration and database architecture.

### Next Steps & Action Items

1.  **Database Schema Setup**: 
    *   You need to design and create the PostgreSQL tables in Supabase.
    *   Required tables likely include: `profiles` (linked to `auth.users`), `orders`, `clients`, `time_entries`, and `invoices`.

2.  **Replace Mock Data**:
    *   Currently, data is heavily mocked in the UI files (e.g., `const clients = [...]` in `clients/page.tsx`) or via the `hooks/use-data.ts` file.
    *   Your job is to rip out these mock arrays and replace them with real `supabase.from('table').select('*')` queries.

3.  **Implement Actual Button Logic**:
    *   Every button in the dashboard (Save Profile, Start Timer, New Client, Accept Delivery) is currently wired to a `toast.success()` placeholder to simulate interactivity.
    *   You need to replace these toast triggers with actual `INSERT` or `UPDATE` mutations to the Supabase database.

### Important Environment Context
*   The project requires a `.env.local` file containing:
    *   `NEXT_PUBLIC_SUPABASE_URL`
    *   `NEXT_PUBLIC_SUPABASE_ANON_KEY`
*   The Supabase Auth email templates are currently configured for **Magic Link** (`{{ .ConfirmationURL }}`). Do not assume an OTP flow unless you instruct the user to change their Supabase email template to use `{{ .Token }}`.
*   If you encounter Next.js Server Component errors (e.g., `useState only works in Client Components`), ensure you add `"use client"` to the top of the file.

### How to Run
```bash
npm run dev
```
