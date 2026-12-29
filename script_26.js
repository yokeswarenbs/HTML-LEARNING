// Day 26 - Optional Chaining and Nullish Coalescing

// 1. Optional Chaining
const employee = {
    name: "Alex",
    manager: {
        name: "John"
    }
};

console.log(employee.manager?.name);
console.log(employee.department?.name);


// 2. Nullish Coalescing
let score = null;

console.log(score ?? 100);


// 3. Difference between ?? and ||
console.log(0 ?? 100);
console.log(0 || 100);

console.log(false ?? true);
console.log(false || true);


// 4. Default values
let username = null;
let isActive = false;

console.log(username ?? "Unknown");
console.log(isActive ?? true);


// 5. Combining Optional Chaining and Nullish Coalescing

const players = [
    {
        name: "Raistar",
        stats: {
            kills: 15,
            wins: 3
        }
    },
    {
        name: "SK Sabir",
        stats: null
    },
    {
        name: "TSG Legend"
    }
];

for (const player of players) {
    console.log(player.name);
    console.log(player.stats?.kills ?? 0);
    console.log(player.stats?.wins ?? "Not available");
}