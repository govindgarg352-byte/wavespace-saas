# Wavespace — Premium SaaS Client Dashboard

<div align="center">

**A production-ready, full-stack SaaS client portal for content writing businesses.**

Built with **Next.js 14** · **Supabase** · **Tailwind CSS** · **Framer Motion**

[Live Demo](https://wavespace.netlify.app) · [Report Bug](https://github.com/issues)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **🔐 Secure Auth** | Magic link + password auth via Supabase with middleware-protected routes |
| **📊 Dashboard** | Real-time metrics, revenue charts (Recharts), and activity feed |
| **📝 Orders** | Full CRUD for content orders with status tracking |
| **👥 Clients** | Client management with auto-tracked project counts and revenue |
| **⏱ Time Tracking** | Log billable/non-billable hours with duration parsing |
| **💳 Billing** | Invoice history, plan management, payment method storage |
| **⭐ Reviews** | Public review system with star ratings and masonry layout |
| **📱 Responsive** | Mobile-first design with hamburger nav and touch-optimized UI |

## 🛡️ Security

This project has undergone a comprehensive security audit covering:

- ✅ Open redirect prevention in auth callback
- ✅ Security headers (HSTS, CSP, X-Frame-Options, etc.)
- ✅ Client-side rate limiting on login
- ✅ Error message normalization (prevents user enumeration)
- ✅ CSV injection protection on data exports
- ✅ Avatar URL sanitization (XSS prevention)
- ✅ Strong password requirements (8+ characters)
- ✅ PostgreSQL `SECURITY DEFINER` functions with `search_path` pinning
- ✅ Row Level Security (RLS) on all Supabase tables

## 🏗️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL + SSR Auth)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.dev/)
- **Hosting**: [Netlify](https://netlify.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com/) project

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/wavespace-saas.git
cd wavespace-saas

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Database Setup

Run the SQL schema in your Supabase SQL Editor:

```bash
# Copy the contents of supabase_setup.sql into Supabase SQL Editor
```

> ⚠️ The setup file contains `DROP TABLE` statements. Only run on a fresh database.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── (auth)/          # Login, Signup, Reset Password, Verify
│   ├── (dashboard)/     # Protected dashboard routes
│   │   ├── billing/     # Subscription & invoice management
│   │   ├── clients/     # Client CRUD
│   │   ├── dashboard/   # Main dashboard with metrics
│   │   ├── orders/      # Order management
│   │   ├── reviews/     # Public review system
│   │   ├── settings/    # Profile & security settings
│   │   └── time/        # Time tracking
│   ├── auth/callback/   # Supabase auth callback handler
│   └── page.tsx         # Landing page
├── components/          # Reusable UI components
├── hooks/               # Custom data hooks (Supabase queries)
├── lib/supabase/        # Supabase client/server configuration
├── middleware.ts         # Route protection middleware
└── public/              # Static assets
```

## 🌐 Deployment

This project is configured for **Netlify** with the `@netlify/plugin-nextjs` plugin.

```bash
# Build for production
npm run build
```

Security headers are configured in both `netlify.toml` and `next.config.mjs`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ using Next.js, Supabase, and Tailwind CSS**

</div>
