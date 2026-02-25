# QR-ResQ D2C Website — Product Requirements Document

## Project Overview
**Product:** QR-ResQ Emergency Contact Label
**Brand:** Qresq — Ring and Rescue
**Price:** ₹999 (one-time payment, lifetime validity)
**Target Market:** Vehicle owners in Karnataka (Bikes, Cars, Autos)
**Goal:** High-conversion D2C website to drive purchases

---

## Architecture

**Stack:**
- Frontend: React 19 + Tailwind CSS + Framer Motion
- Backend: FastAPI + MongoDB
- Payment: Razorpay payment link redirect (https://rzp.io/rzp/okoCKu0)
- Fonts: Barlow Condensed (headings) + Inter (body) + Noto Sans Kannada

**Key Files:**
- `/app/frontend/src/App.js` — Router with 7 routes
- `/app/frontend/src/translations.js` — Bilingual EN/KN content
- `/app/frontend/src/context/LanguageContext.js` — Language context
- `/app/frontend/src/pages/Home.jsx` — Full homepage
- `/app/frontend/src/pages/HowItWorks.jsx`
- `/app/frontend/src/pages/FAQ.jsx`
- `/app/frontend/src/pages/Contact.jsx`
- `/app/frontend/src/pages/Media.jsx`
- `/app/frontend/src/pages/UserGuide.jsx`
- `/app/frontend/src/pages/BecomePartner.jsx`
- `/app/frontend/src/components/Navbar.jsx` — Logo + EN/KN toggle + Buy btn
- `/app/frontend/src/components/Footer.jsx`
- `/app/frontend/src/components/RainEffect.jsx` — CSS rain animation
- `/app/frontend/src/components/NotificationPopup.jsx` — Emergency alert popup
- `/app/frontend/src/components/StickyMobileCTA.jsx` — Mobile sticky bar
- `/app/backend/server.py` — Contact + Partner form APIs

---

## User Personas

1. **Ravi (Bike Rider, Bengaluru)** — Worried about accidents, wants family to be reached quickly
2. **Priya (Car Owner, Mysuru)** — Concerned about wrong parking disputes and privacy
3. **Siddaiah (Auto Driver, Mangaluru)** — Wants emergency contact without sharing personal number
4. **Dealer/Partner** — Wants to resell QR-ResQ in their district

---

## Core Requirements (Static)

### Design
- [x] Cinematic hero section with rainy night background
- [x] CSS rain animation (80 randomized drops)
- [x] Deep Navy Blue (#0B1F3B), Electric Blue (#1DA1F2), Emergency Red (#FF4D4D)
- [x] Brand Gold (#F5C518) accents
- [x] Glassmorphism cards
- [x] Glow effects and float animations
- [x] Framer Motion scroll animations
- [x] Mobile-first responsive design

### Functionality
- [x] Animated notification popup "Emergency Contact Notified" (appears at 2.5s, repeats at 13s)
- [x] EN/Kannada language toggle in navbar
- [x] Razorpay payment link button (₹999)
- [x] Watch How It Works → Instagram link
- [x] Sticky mobile CTA bar
- [x] Qresq brand logo image in navbar and footer

### Pages
- [x] Home — Hero, trust bar, 6 features, 3-step how-it-works, use cases, product showcase, testimonials, pricing
- [x] How It Works — Detailed 3-step guide with tips
- [x] FAQ — 10 questions accordion
- [x] Contact — Form + WhatsApp + Instagram + Address
- [x] Media — Gallery with 6 product images + Instagram CTA
- [x] User Guide — 5-step guide with product showcase
- [x] Become a Partner — Karnataka district selector + partner form

### Backend APIs
- [x] POST /api/contact — Contact form submissions
- [x] POST /api/partner — Partner applications
- [x] GET /api/inquiries — All inquiries (admin)

---

## What's Been Implemented

### 2025-12 — Social Proof & Conversion Optimization
- **NEW Pricing Section**: ₹999 crossed → ₹699 offer price with "LIMITED OFFER" badge
- **Stock Counter**: "Only for 1st 500 customers" with progress bar (189/500 left)
- **Dynamic Notifications**: 22 cycling business messages (purchases, reviews, emergencies, orders)
- **SEO Meta Tags**: Complete with description, keywords, Open Graph, Twitter cards
- **WhatsApp Updated**: Contact number now +91 8088233803
- **Multi-language**: EN/Kannada toggle fully functional across all pages

### 2025-02 — Design Polish
- Replaced Barlow Condensed with Space Grotesk (professional, modern heading font)
- Removed all yellow/gold (#F5C518) from UI — strict Navy + Electric Blue + Emergency Red palette
- Removed uppercase from all main headings — cleaner, more readable
- Updated all feature, step, use-case, partner, guide color accents to Electric Blue / Emergency Red only
- Full 7-page bilingual website
- Cinematic hero with AI-generated rainy night background
- User-provided product images integrated throughout
- Qresq logo image in navbar + footer
- Contact and partner forms connected to MongoDB
- 100% test pass rate (15/15 tests)

---

## Prioritized Backlog

### P0 — Must Have (Done)
- [x] Homepage with all sections
- [x] Razorpay payment integration
- [x] Bilingual EN/Kannada
- [x] All 7 pages
- [x] Contact form
- [x] Partner form

### P1 — Should Have (Next Sprint)
- [ ] WhatsApp number update (current placeholder +91-9000000000)
- [ ] Real customer testimonials with photos
- [ ] Actual press coverage / media links
- [ ] Analytics integration (Google Analytics or Mixpanel)
- [ ] Order tracking feature
- [ ] SEO meta tags and Open Graph

### P2 — Nice to Have
- [ ] Admin dashboard to view inquiries
- [ ] Razorpay embedded checkout (instead of redirect)
- [ ] User QR registration portal
- [ ] Referral program for partners
- [ ] WhatsApp Business API integration
- [ ] Video background for hero section

---

## Next Tasks

1. **Update WhatsApp number** in Contact.jsx (WHATSAPP_URL) with real number
2. **SEO optimization** — Add meta tags, title, Open Graph for each page
3. **Analytics** — Add Google Analytics or similar tracking
4. **Real testimonials** — Replace demo testimonials with verified customer reviews
5. **Media page** — Add real press coverage and Instagram embed
