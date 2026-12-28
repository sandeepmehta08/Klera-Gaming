export const games = [
  { slug: "supermario", name: "Super Mario", cost: 100, art: "/art/platform.png", colour: "#8DBBFF" },
  { slug: "tekken", name: "Tekken", cost: 150, art: "/art/fighter.png", colour: "#FF4D3D" },
  { slug: "pacman", name: "Pac-Man", cost: 80, art: "/art/maze.png", colour: "#FFCE2E" },
  { slug: "sonic", name: "Sonic", cost: 200, art: "/art/speed.png", colour: "#2338E0" },
  { slug: "topgear", name: "Top Gear", cost: 200, art: "/art/racer.png", colour: "#FF8A1F" },
  { slug: "pong", name: "Pong", cost: 200, art: "/art/paddle.png", colour: "#22B573" },
];

export const findGame = (slug) => games.find((game) => game.slug === slug);
