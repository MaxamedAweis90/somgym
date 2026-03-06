# 🏋️‍♂️ SOMGYM - Experience-Driven Gym Operating System

**SOMGYM** is a modern, B2B SaaS platform designed to transform traditional gym management into a seamless, high-energy experience. Moving away from boring, static dashboards, SOMGYM focuses on **"Logical Flows"** and **"Real-time Pulses"** to keep gym owners, staff, trainers, and members connected.

---

## 🚀 The Core Philosophy: "Experience over Management"

Most systems are built for data entry; SOMGYM is built for **action**.

- **Logical Ease:** Every user interface is designed to answer the question: _"What do I need to do right now?"_
- **The Pulse:** A live-updating view of the gym’s energy, revenue, and attendance.
- **Frictionless Onboarding:** A QR-based registration that takes a user from the door to a workout in under 60 seconds.

---

## 🛠 Tech Stack

- **Frontend:** [Vinext](https://github.com/vinext) (Vite-based Next.js API surface for extreme speed).
- **Backend:** [Appwrite](https://appwrite.io/) (Auth, Real-time Database, Functions, and Storage).
- **Styling:** Tailwind CSS (Modern, Dark-Mode first, Glassmorphism).
- **Deployment:** Vercel.

---

## 👥 Role-Based Architecture

### 1. 👑 The Owner (The Command Center)

Focused on business health and "The Pulse."

- **Revenue Heatmap:** Visual calendar showing daily/monthly/yearly income growth.
- **Retention Vibe Meter:** Real-time data showing member churn vs. growth.
- **Staff Timeline:** A live feed of what trainers and desk staff are doing.

### 2. 🖥 The Desk (The Operational Flow)

Focused on keeping the lobby moving and members happy.

- **Live Check-in Feed:** Real-time list of members entering the gym.
- **Smart Member Search:** Quick access to WhatsApp numbers, payment status, and profiles.
- **Instant Actions:** One-click buttons to "Approve Payment," "Remove User," or "Renew Membership."

### 3. 👟 The Trainer (The Client Architect)

Focused on member results and professional routine building.

- **Visual Client Cards:** Unified cards with **Vertical Color Stripes** to indicate goals:
  - 🔴 **Red:** Muscle Gain
  - 🔵 **Blue:** Weight Loss
  - 🟢 **Green:** General Fitness / Maintenance
- **Template Builder:** Quick-select workout routines using sliders and pre-defined blocks.
- **Engagement:** Direct WhatsApp integration to push routines to clients.

### 4. 📱 The User (The Frictionless Journey)

Focused on a smooth, modern entry into the gym community.

- **QR Entry:** Scan-to-register flow (No app download required).
- **Multi-Auth:** Login via **Gmail** or **Phone Number**.
- **Onboarding Wizard:** A simple step-by-step form: _Goal Selection -> Trainer Choice -> Payment._
- **Success Flow:** Instant access to the **Gym WhatsApp Motivation Group** and direct contact with their assigned trainer.

---

## 🔄 The Logic Flow (B2B SaaS Model)

1. **Universal Core:** The system is built as a unified engine.
2. **Payment Ready:** Designed to integrate with local (Sahal, Zaad, Premier Wallet) and international payment gateways.
3. **SaaS Scalability:** The database is architected to support future multi-tier pricing and a master "Super-Admin" dashboard to manage multiple gym clients.

---

## 🗺 Implementation Roadmap

- [ ] **Phase 1:** Project Initialization (Vinext + Appwrite Client).
- [ ] **Phase 2:** Authentication Flow (Phone & Google OAuth2).
- [ ] **Phase 3:** The User Onboarding Wizard (The first functional "Flow").
- [ ] **Phase 4:** Desk & Owner Real-time Dashboards.
- [ ] **Phase 5:** Trainer Routine Builder & Client Management.
- [ ] **Phase 6:** Deployment & SaaS Tier Integration.
