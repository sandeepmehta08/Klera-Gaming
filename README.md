# Klera

![Klera Banner](./public/takken.jpg)

![Klera Preview](./public/pr.jpg)

Welcome to **Klera**, a revolutionary platform where gaming meets financial innovation. Use your wallet to buy coins, sell them for money, and immerse yourself in exciting single-player and 1v1 games like Tekken 3 and Super Mario.

---

## Getting Started
Follow these steps to set up and run the project locally:

### Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [Git](https://git-scm.com/)

### Installation Guide

1. Open your terminal or command prompt and navigate to your desired directory (e.g., Desktop):
   ```bash
   cd Desktop/
   ```

2. Clone the repository:
   ```bash
   git clone https://github.com/sandeepmehta08/Klera-Gaming.git
   ```

3. Navigate into the project directory:
   ```bash
   cd Klera-Gaming
   ```

4. Install the required dependencies:
   ```bash
   npm install
   ```

5. Set up environment variables: copy `.env.example` to `.env` and fill in your Firebase project credentials.
   ```bash
   cp .env.example .env
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

### Accessing the Application
After running the development server, open your browser and visit:
```
http://localhost:5173
```

---

## Project Structure

```
Klera/
├── public/
│   ├── assets/
│       ├── bg-01.jpg
│       ├── logo.png
│   ├── takken.jpg
│   ├── mario.jpg
│   ├── pacman1.jpg
│   ├── pong.webp
│   ├── sonic-01.jpg
├── src/
│   ├── components/
│       ├── Feedback.jsx
│       ├── Header.jsx
│       ├── Hero.jsx
│       ├── InputField.jsx
│   ├── pages/
│       ├── LoginSignup.jsx
│       ├── WalletPage.jsx
│   ├── games/
│       ├── Pacman.jsx
│       ├── PongGame.jsx
│       ├── Sonic.jsx
│       ├── SuperMario.jsx
│       ├── Taken.jsx
│       ├── TopGear.jsx
│   ├── utils/
│       ├── validation.js
│   ├── firebaseConfig.js
│   ├── App.jsx
│   ├── main.jsx
├── package.json
├── vite.config.js
├── tailwind.config.js
├── README.md
```

---

## Features

- **Dynamic Wallet System**: 
  - Buy coins to play games.
  - Sell coins for real money.

- **Gaming Modes**:
  - Single-player games like Super Mario.
  - 1v1 multiplayer games such as Tekken 3.

- **Integrated User Experience**:
  - Easy login and signup.
  - Smooth gameplay experience.

---

## Built With

- **React.js** - Frontend framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling framework
- **Firebase** - Authentication and backend
- **Netlify** - Hosting platform

---

## Contact
For any questions or suggestions, feel free to reach out:
- **Name:** Sandeep Mehta
- **Email:** [sandeepmehta2508@gmail.com](mailto:sandeepmehta2508@gmail.com)
- **GitHub:** [sandeepmehta08](https://github.com/sandeepmehta08)

---

![Klera Logo](./public/logo.png)

Enjoy Gaming!

