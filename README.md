<<<<<<< HEAD
# Service Marketplace - Frontend (Next.js + Redux Toolkit)

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Redux Toolkit + React Redux (State Management)
- Tailwind CSS
- Axios (Backend API Call)
- JWT Token Cookie-তে রাখা হয়, Middleware দিয়ে Route Protection

## Backend-এর সাথে সংযোগ
এই Frontend `backend/` (FastAPI) প্রজেক্টের সাথে সংযুক্ত হয়ে কাজ করে। Backend আগে চালু করতে হবে।

## Local Setup

### ১. Dependencies Install করুন
```bash
npm install
```

### ২. Environment Variable সেট করুন
```bash
cp .env.local.example .env.local
```
`.env.local`-এ Backend API URL ঠিক আছে কিনা দেখুন:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### ৩. Development Server চালু করুন
```bash
npm run dev
```

Frontend চলবে: `http://localhost:3000`

## Folder Structure (সংক্ষেপে)
- `src/app/` — Next.js App Router Pages (Route Group দিয়ে Auth/User/Vendor/Admin আলাদা করা)
- `src/components/` — UI, Layout, Auth, Marketplace, Checkout, Vendor, Admin Component
- `src/store/` — Redux Toolkit Store ও Slices (auth, service, order, vendor, admin)
- `src/lib/api/` — Backend-এর প্রতিটা Endpoint-এর জন্য আলাদা API Function
- `src/middleware.ts` — Role-Based Route Protection (Edge-এ চলে)

## Authentication ও RBAC কীভাবে কাজ করে
1. Login করার পর Backend থেকে JWT Token পাওয়া যায়, যা Cookie-তে (`access_token`, `user_role`) রাখা হয়
2. প্রতিটা Axios Request-এ Interceptor দিয়ে Token Header-এ যুক্ত করা হয়
3. `middleware.ts` প্রতিটা Protected Route-এ ঢোকার আগে Cookie Check করে — Role না মিললে `/unauthorized`-এ Redirect করে
4. Client-Side-এ `ProtectedRoute` Component দিয়ে Double-Check করা হয় (Middleware bypass হলেও সুরক্ষিত থাকে)
5. 401 Response পেলে Axios Interceptor Auto-Logout করে Login Page-এ পাঠিয়ে দেয়

## Test Login (Backend Seed Data দিয়ে)
| Role   | Email                  | Password   |
|--------|------------------------|------------|
| Admin  | admin@marketplace.com  | Admin123!  |
| Vendor | vendor@marketplace.com | Vendor123! |
| User   | user@marketplace.com   | User123!   |

## Production Build (Vercel Deploy)
```bash
npm run build
npm run start
```
Vercel-এ Deploy করার সময় Environment Variable-এ `NEXT_PUBLIC_API_URL` দিতে হবে (VPS-এ চলা Backend-এর Public URL)।
=======
# task4_fontend
>>>>>>> e599b2f43d8084dc9adf9a604cebf474a5cf986e
