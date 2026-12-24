# Klera

![Klera Banner](./public/takken.jpg)

![Klera Preview](./public/pr.jpg)

[![CI](https://github.com/sandeepmehta08/Klera-Gaming/actions/workflows/ci.yml/badge.svg)](https://github.com/sandeepmehta08/Klera-Gaming/actions/workflows/ci.yml)

**Klera** is a retro-gaming wallet platform — buy coins, spend them to play classic arcade games (Tekken 3, Super Mario, Pac-Man, Sonic, Pong, Top Gear), and compete for real money. Think arcade cabinet meets wallet app.

**Live:** [klera-gaming.vercel.app](https://klera-gaming.vercel.app)

---

## Features

- **Wallet system** — add cash, buy/sell coins, and withdraw, with a glowing arcade-style dashboard
- **Six retro games** — Pong is fully custom-built; the rest stream from a third-party retro-gaming embed
- **Auth** — email/password and Google sign-in via Firebase
- **Toast notifications, loading states, and route-level code splitting** for a smoother UX
- **Tested** — Vitest + React Testing Library, with CI running lint/test/build on every push

---

## Built With

- **React 18** + **Vite** — frontend and build tooling
- **Tailwind CSS** — styling
- **Firebase** — authentication and Firestore (wallet data)
- **Vercel** — hosting and deployment
- **Vitest** + **React Testing Library** — testing
- **GitHub Actions** — CI

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- [Git](https://git-scm.com/)
- A [Firebase](https://firebase.google.com/) project (for Auth + Firestore)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sandeepmehta08/Klera-Gaming.git
   cd Klera-Gaming
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables — copy `.env.example` to `.env` and fill in your Firebase project credentials:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint      # run ESLint
npm test          # run the test suite
```

---

## Project Structure

```
Klera-Gaming/
├── public/                  # static assets (images, fonts, video)
├── firestore.rules          # Firestore security rules (not yet deployed)
├── vercel.json              # SPA rewrite config for Vercel
├── src/
│   ├── components/          # Header, Hero, Gamegrid, Footer, Feedback
│   ├── pages/                # LoginSignup, Walletpage
│   ├── games/                # Pacman, PongGame, Sonic, SuperMario, Takken, TopGear, GameEmbed
│   ├── hooks/                 # useAuth, useCountUp
│   ├── context/               # ToastContext
│   ├── utils/                  # validation.js (+ tests)
│   ├── firebase/                # firebaseConfig.js
│   ├── test/                     # Vitest setup
│   ├── App.jsx
│   └── main.jsx
└── .github/workflows/ci.yml  # lint + test + build on push
```

---

## Deployment

Hosted on Vercel, connected to this repo's `master` branch — every push triggers an automatic deployment. The following environment variables must be set in the Vercel project settings (same keys as `.env.example`):

```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_FIREBASE_MEASUREMENT_ID
```

Also add your deployment domain to **Firebase Console → Authentication → Settings → Authorized domains**, or login/signup will fail.

---

## Known Limitations

This is an actively evolving project. A few things worth knowing:

- **No real payment gateway** — wallet actions (add cash, withdraw) are currently simulated, not connected to a payment processor.
- **No win/loss payout loop yet** — playing a game costs coins, but nothing pays out based on the result. The core "compete and earn" mechanic is still being built.
- **Most games are third-party embeds** — only Pong is custom-built; the rest stream from an external retro-gaming site and can be slow to load.
- **Client-side wallet writes** — Firestore security rules exist in `firestore.rules` but aren't deployed yet, so wallet values aren't currently protected against tampering.

---

## Contact

- **Name:** Sandeep Mehta
- **Email:** [sandeepmehta2508@gmail.com](mailto:sandeepmehta2508@gmail.com)
- **GitHub:** [sandeepmehta08](https://github.com/sandeepmehta08)
