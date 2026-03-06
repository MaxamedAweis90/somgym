# SOMGYM Codebase Plan & Technical Roadmap

## 1. Frontend Architecture (Vinext)
- **Framework Structure**: Next.js App Router paradigm, accelerated by Vite. Use `vinext dev` in local environments.
- **Styling**: Tailwind CSS with custom CSS variables for goals, dark mode.
- **State**: Appwrite SDK initialized in a client wrapper, utilizing Context or standard Zustand state for user role parsing.
- **Views**:
  - `/owner` - The Pulse (occupancy heatmap, momentum charts).
  - `/desk` - Desk Operations (live feed, fast-action check-ins).
  - `/trainer` - The Architect (building routines, member cards with vertical color stripes).
  - `/onboarding` - User registration wizard, QR access code, multi-auth.

## 2. Appwrite Schema & Services

### Authentication
- Appwrite Phone (OTP) and OAuth2 (Google Workspace) adapters configured.

### Database (`SomGymDB`)
**Collection: `Users`**
- `userId` (string, PK)
- `role` (enum: `OWNER`, `DESK`, `TRAINER`, `MEMBER`)
- `status` (string)
- `assignedTrainerId` (string)

**Collection: `Members`**
- `memberId` (string, PK)
- `goal` (enum: `WEIGHT_LOSS` (Blue), `MUSCLE_GAIN` (Red), `MAINTENANCE` (Green))
- `plan` (string)
- `whatsappConnected` (boolean)

**Collection: `Visits` (Live Check-ins)**
- `visitId` (string, PK)
- `memberId` (string, FK)
- `timestamp` (datetime)
- `status` (string)

**Collection: `Payments`**
- `paymentId` (string, PK)
- `memberId` (string, FK)
- `amount` (float)
- `date` (datetime)

### Realtime Strategy
- Desk components subscribe to the `Visits` and `Payments` collections via Appwrite SDK for instant refresh.
- Owner views subscribe to the same endpoints for aggregating a live heat map.

## 3. Workflow Sequence
1. **Initialize Vinext**: Spin up Next.js infrastructure and adapt it for Vite speed.
2. **Appwrite Client**: Construct `/lib/appwrite.ts` handling the multi-auth channels.
3. **Onboarding Wizard**: Step-by-step unauthenticated component that connects a new member's info, registers their Appwrite account, and redirects them to the post-payment success flow + WhatsApp handoff.
