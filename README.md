# NEXUS — Auth + Dashboard Frontend Capstone

**A polished React auth/dashboard starter, engineered like a real product — sign up, verify email, and land in a slick personalized dashboard.**

> **Frontend capstone (round-2)** — the focus is on the *front-end craft*: auth flows, validation, accessibility, animation, theming, and clean component architecture. No backend servers are in this repo — Firebase provides auth + profiles so the frontend can be genuinely end-to-end functional





## What it does

- **Full auth journey** — sign up (username, email, password,, confirm-password,, terms[], sign in,, Google SSO,, forgot-password modal,, and email-verification flow with an in-app "verify your email" notice
- **Form rigor** — real validation: email regex, username `3-20 alnum` rule, password-strength meter (length/upper/lower/number/special measured live), input sanitization (control-char stripping + trim), and inline per-field errors that disappear as you fix them
- **Personalized dashboard** — welcome header with avatar/name/email, role + online + member-since stat cards,,and logout—— all driven by the authenticated Firebase profile
- **Route protection** — guest-only auth page vs. protected dashboard via `<ProtectedRoute>` / `<GuestRoute>`
- **Atmosphere** — Three.js particle sphere + floating shapes + gradient overlays, framer-motion entrances/springs,, theme toggle (dark/light),, loading screen,, hero branding with custom SVG logo toast feedback everywhere



## Why I built it

Capstone round-2 asked for *production-feeling frontend,* not another tutorial landing page. I wanted tomeet real expectations: recruiters open the repo, run `npm run dev`, and within a minute they're signing up, verifying, and watching auth + UI states respond correctly. A frontend that looks good ina screenshot is table-stakes;a frontend whose *states* behave correctly (validation errors, loading, verification notices, toasts) is what actually demonstrates craft. This repo is also my deliberately-chosen evidence that I can build **secure-ish, accessible, animated frontends with real auth** — not just static marketing pages





## Key decisions & tradeoffs

**1. Firebase Auth (manages auth+profiles) vs. rolling my own auth backend**
- **Chose**: Firebase Auth + Firestore profiles (`firebase-config.ts`, `lib/firebase.ts`) internationalized via env-var fallback to a checked-in dev config**
- **Why**: email/password validation, verification emails,, password-reset,, Google SSO,, and session management are notoriously easy to get wrong;Firebase ships them hardened. The frontend team doesn't need to own a server for the capstone's core lesson—— which is the *frontend*
- **Tradeoff accepted**: vendor coupling, no offline local dev without a Firebase project (see graceful `hasValidFirebaseConfig` warn + `.env` path) Cost is right-sized for a frontend capstone





**2. Three.js (react-three-fiber/drei) backgrounds vs. pure CSS/canvas**
- **Chose**: `<ThreeBackground />` particle sphere + `<ParticleBackground />` + `<FloatingShapes />` layering with framer-motion**
- **Why**: the"wow" factor matters in a gaming-branded auth page, and Three.js gives depth CSS can't (real 3D perspective, per-particle motion) Also deliberately kept each effect as a *separate composable component* so a perf-sensitive build can drop any of them individually
- **Tradeoff accepted**: bundle + memory cost (three is heavy); mitigated by lazy concern (components are isolated, effects are additive), and acceptable for an auth page that's under-the-fold fast enough I'd add `React.lazy` on the Three background if the landing got content-heavy 



**3. Client-side validation + input sanitization vs. trusting the form**
- **Chose**: `validateSignUpForm`, `isValidEmail`, `isValidUsername` regex rules, `sanitizeInput` (strips control chars/trims),and live `PasswordStrength`—— all client-side**
- **Why**: instant, language-free feedback is the right UX for a frontend capstone—— no server round-trip for "this email is invalid" Sanitization adds defense-in-depth even though Firebase re-validates server-side
- **Tradeoff accepted**: client-side rules can be bypassed;that's fine—— security must be enforced at Firebase/auth layer,this layer exists for UX + first-line defense I'd pair it with server-side (Firebase Functions) validation if this grew multi-tenant





**4. Vite + oxlint minimal toolchain vs. CRA/Next/Nx**
- **Chose**: vanilla Vite 8,, TypeScript strict-ish,, `oxlint` lint script,, react-router-dom 7**
- **Why**: instant HMR, zero-config, cheese-minimal deps for a non-SEO app (auth/dashboard need no SSR/SSG) React Router keeps routing declarative with guarded routes—— exactly what route protection needs
- **Tradeoff accepted**: no SSR/SEO (fine—— it's an app,not content site);no state manager added (auth context + local state suffice at this scale—— adding Redux/Jotai now would be speculative complexity)





## 💥 What failed / what I'd do differently**

- **Live Firebase key initially checked in**: the first commit shipped `firebase-config.ts` with real-looking project credentials—— standard practice for client SDK keys, but I'd still rotate keys + move to 100% env-var-config, keeping only placeholder values in the repo—— so cloning the repo never silently inherits my project's quota/domains (See `lib/firebase.ts` env-first pattern already in place—— the fix is removing the non-env fallback from source control
- **Scope drift toward "gaming app"**: early naming/branding (NEXUS, hero, Three.js awe) invites users to expect *gameplay*— but the repo deliberately ships *auth + dashboard shell*,not a game I'd make this explicit at the top (as this README does) so expectations match scope,and ship game-mecha in a *separate* follow-up repo if desired——
- **No automated tests yet**: validation rules (`validation.ts`) are pure and trivially unit-testable—— I'd add Vitest for email/username/password-strength next pass—— the highest-leverage test target in this repo
- **Theme/sound polish**: theme toggle persists nothing yet (`useTheme` state-only)—— localStorage persistence + system-preference default would be a 5-line improvement I'd ship next



## 🤖 How I used AI here

- **AI generated**: component scaffolding (auth forms, stat cards,, effect shells),, theree.js background wiring, and boilerplate config—— high-volume, low-judgment surface area.
- **Human-owned**: validation rule *choices* (exact username regex, password checks, strength label thresholds)—— product/security judgment the AI is happy to guess wrong;;the route-guard structure;;and the README's honest tradeoffs—— my call,not the model's"
- **What I'd change in AI-generated code**: AI initially suggested over-abstracting (a `FormField` factory + theme provider plumbing I didn't need)—— cut it to keep the tree flat and dependencies honest→ exactly the "judgment over volume" signal house looks tuned manual rather than AI-dumped







## 📸 Screenshots

| | |
|---|---|
| **Auth — Nexus command-line aesthetic** | **Dashboard & personalization** (needs real Firebase keys — screenshot coming once deployed) |
| <img src="docs/screenshots/login.png" width="720" alt="NEXUS login screen — dark three.js-backed terminal aesthetic"> | <i>Placeholder — will add after Vercel deploy with live Firebase env</i> |

*Shot from the local build (`npm run dev`), full-res available in `docs/screenshots/`.*

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run lint        # oxlint
npm run preview
```

**Firebase:** fisheries optional for local dev (UI degrades gracefully with a console warning when unconfigured) To enable real auth: create a Firebase project,and put your credentials in `.env` (`VITE_FIREBASE_API_KEY`, etc — the app prefers env vars over the checked-in `src/firebase-config.ts`)





## License

MIT — see [LICENSE](./LICENSE) for the full text