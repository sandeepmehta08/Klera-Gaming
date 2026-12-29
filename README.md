# Klera

[![CI](https://github.com/sandeepmehta08/Klera-Gaming/actions/workflows/ci.yml/badge.svg)](https://github.com/sandeepmehta08/Klera-Gaming/actions/workflows/ci.yml)

**Klera** is a retro-gaming wallet platform — buy coins, and spend them to play retro arcade games in your browser. Think arcade cabinet meets wallet app. Coins and cash are in test mode: no real money is charged or paid out.

**Live:** [klera-gaming.vercel.app](https://klera-gaming.vercel.app)

**Campus launch:** a go-to-market stall brought in 350+ players, and 60% of them tried two or more games.

---

## Features

- **Wallet system** — add cash, buy/sell coins, and withdraw, with a preview of your new balance before you confirm
- **Six retro games** — Pong runs inside the app; the rest stream from a third-party retro-gaming embed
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
├── public/                  # pixel art (public/art)
├── firestore.rules          # Firestore security rules (published by hand in the Firebase console)
├── vercel.json              # SPA rewrite config for Vercel
├── src/
│   ├── components/          # Header, Hero, Gamegrid, PlayDialog, HowItWorks, Feedback, Footer
│   ├── pages/                # LoginSignup, Walletpage
│   ├── games/                # Pacman, PongGame, Sonic, SuperMario, Tekken, TopGear, GameGate, GameShell, GameEmbed
│   ├── hooks/                 # useAuth, useCountUp
│   ├── context/               # AuthContext, ToastContext
│   ├── data/                  # games list (names, costs, art)
│   ├── services/              # wallet reads and writes, paid play passes
│   ├── utils/                  # validation, walletQuote, format, authErrors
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
- **Client-side wallet writes** — Firestore rules limit each player to their own wallet, but there is no server, so a technical player could still give themselves test coins. Wallet changes need to move to a server before any real money is involved.

---

## Contact

- **Name:** Sandeep Mehta
- **Email:** [sandeepmehta2508.connect@gmail.com](mailto:sandeepmehta2508.connect@gmail.com)
- **GitHub:** [sandeepmehta08](https://github.com/sandeepmehta08)
