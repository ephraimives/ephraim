//console.log("my name is ephraim");

// Starter Dataset — Copy this into dataProcessor.js
const raftingTrips = [
  { id: 101, title: "Half-Day Family Splash", price: 50, level: "Beginner", duration: "3 hrs" },
  { id: 102, title: "Full-Day Canyon Express", price: 95, level: "Advanced", duration: "6 hrs" },
  { id: 103, title: "Sunset Scenic Float", price: 40, level: "Beginner", duration: "2 hrs" },
  { id: 104, title: "Devil's Hole Class V", price: 120, level: "Expert", duration: "5 hrs" }
];

// --- TASK 1: Arrow Function & Destructuring ---
// Write a function named 'summarizeTrip' using arrow syntax:


for (let i = 0; i < raftingTrips.length; i++) {
  console.log(`Trip: ${raftingTrips[i].title} | Price: $${raftingTrips[i].price} `);
}



let formattedCards = [];

//<div class="card">...</div>

for (let i = 0; i < raftingTrips.length; i++) {
  formattedCards.push(`<div class="card">"Title: ${raftingTrips[i].title} | Price: $${raftingTrips[i].price}"<div "`);
}

console.log(formattedCards);





//summariseTrip = ({ title, price, level, duration }) => {
//raftingTrips.map(
// --- TASK 2: Use .map() to format trip HTML cards ---
// Create a variable named 'formattedCards':

//const formattedCards = raftingTrips.map(summarizeTrip);

// --- TASK 3: Use .filter() to find affordable trips ---
// Create a variable named 'budgetTrips' (price < 75):


// Log your results to verify in terminal using: node dataProcessor.js

/*
// Traditional anonymous function
(function (a) {
  return a + 100;
});

// 1. Remove the word "function" and place arrow between the argument and opening body brace
(a) => {
  return a + 100;
};

// 2. Remove the body braces and word "return" — the return is implied.
(a) => a + 100;

// 3. Remove the parameter parentheses
a => a + 100;
*/