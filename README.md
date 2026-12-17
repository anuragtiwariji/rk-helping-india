# RK helping India — React Frontend Prototype

**Brand:** RK helping India · **Design:** Black + Electric Cyan · **Style:** Premium Creator
**Phase:** Frontend Prototype (no Backend, API, or Database)

---

## 🚀 चलाने का तरीका (Run)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # build preview
```

**Requirements:** Node.js 18+

---

## 🔑 Demo Login Credentials

| Panel | Email | Password |
|---|---|---|
| User Panel | `demo@example.com` (या कोई भी email) | कोई भी |
| Admin Panel | `admin@rkhelpingindia.com` (या कोई भी) | कोी भी |

> Login page पर **"Fill demo"** button से credentials automatically भर जाते हैं।
> Admin login के लिए `/login?role=admin` या "Admin Login" tab use करें।

---

## 📁 Folder Structure

```text
rk-helping-india/
├── public/
│   └── images/            ← अपना logo.png यहाँ रखें (README.md देखें)
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/        Logo, Modal, VideoCard, PageHeader, SectionHeading,
│   │   │                 StatCard, Field, EmptyState, RequireAuth
│   │   └── layout/        Navbar, Footer, PublicLayout, DashboardLayout
│   ├── pages/
│   │   ├── public/        Home, About, VideoGallery, PhotoGallery,
│   │   │                 Membership, Contact
│   │   ├── auth/          Login, Register
│   │   ├── user/          Dashboard, Profile, MyVideos, WatchHistory,
│   │   │                 Membership, Payments, Chat, Notifications
│   │   ├── admin/         Dashboard, Users, Videos, Gallery, Premium,
│   │   │                 Membership, Payments, Chat, Notifications,
│   │   │                 Settings, SEO
│   │   └── NotFound.jsx
│   ├── routes/index.jsx   सभी routes + guards
│   ├── context/           AuthContext, DataContext, ToastContext
│   ├── data/              Mock JSON: videos, albums, users, payments,
│   │                     plans, chats, notifications, site
│   ├── utils/helpers.js   formatters + validation + access rule
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css          Black + Electric Cyan design system
├── index.html
├── package.json
└── vite.config.js
```

---

## 🌐 Routes

### Public Website
| Route | Page |
|---|---|
| `/` | Home — hero, stats, intro, featured/latest videos, membership, gallery, contact |
| `/about` | About RK — bio, mission, vision, journey timeline, socials |
| `/videos` | Video gallery — search, category, free/premium filter, sort |
| `/photos` | Photo albums + lightbox preview |
| `/membership` | Plans, benefits, FAQ |
| `/contact` | Contact form + WhatsApp + collaboration |
| `/login` · `/register` | Demo auth (`?role=admin` for admin mode) |

### User Panel (login required)
`/user` · `/user/profile` · `/user/videos` · `/user/history` · `/user/membership` · `/user/payments` · `/user/chat` · `/user/notifications`

### Admin Panel (admin login required)
`/admin` · `/admin/users` · `/admin/videos` · `/admin/gallery` · `/admin/premium` · `/admin/membership` · `/admin/payments` · `/admin/chat` · `/admin/notifications` · `/admin/settings` · `/admin/seo`

---

## ⭐ Key Prototype Features

- **Video Access Rule:** पहली 2 eligible videos **Free**, तीसरी से **Premium** — lock UI के साथ
- **Demo CRUD:** admin videos/gallery/users/plans add/edit/delete (in-memory state)
- **Demo Chat:** user + admin messaging UI
- **Demo Payments:** transaction tables, revenue chart (कोई असली payment नहीं)
- **Toast notifications**, modals, filters, search, lightbox, FAQ accordion
- **Fully responsive** (mobile/tablet/desktop), smooth animations
- **Mock data** सभी `src/data/*.js` files में — backend integration में API से replace होगा

---

## 🔜 Future Phase (अभी नहीं)

Backend API (Node/NestJS) · PostgreSQL + Prisma · JWT/Session auth · Razorpay ·
Cloud video storage + streaming · Socket.IO chat · Android/iOS apps — सभी इसी
shared backend से connect होंगे।

---

**Project Brand:** RK helping India · **Design Identity:** Black + Electric Cyan Premium Creator
