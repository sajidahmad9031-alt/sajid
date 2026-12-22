
// Suspicion: Points are stored as strings.
// Convert them into numbers before sorting.

const players = [
    { name: "Kabir", points: "95" },
    { name: "Asha", points: "9" },
    { name: "Ravi", points: "72" },
    { name: "Neha", points: "100" }
];

// Convert string points into numbers.
const fixedPlayers = players.map((player) => ({
    ...player,
    points: Number(player.points)
}));

// Sort highest to lowest.
fixedPlayers.sort((a, b) => b.points - a.points);

// Print ranking.
fixedPlayers.forEach((player, index) => {
    console.log(`${index + 1}. ${player.name} ${player.points}`);
});
