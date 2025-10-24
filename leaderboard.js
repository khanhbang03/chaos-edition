// Leaderboard state
let leaderboard = JSON.parse(localStorage.getItem("chaosLeaderboard")) || {};

// Update UI
function updateLeaderboardUI() {
  const list = document.getElementById("leaderboard-list");
  list.innerHTML = "";

  // Sort players by score
  const sorted = Object.entries(leaderboard).sort((a,b)=>b[1].score - a[1].score);

  sorted.forEach(([name, data], index) => {
    const li = document.createElement("li");
    if(index === 0) li.classList.add("leader");

    li.innerHTML = `
      <span>${name} ${index === 0 ? "👑" : ""}</span>
      <span>${data.score}</span>
    `;
    list.appendChild(li);
  });
}

// Add score
function addScore(player, amount) {
  if(!leaderboard[player]) leaderboard[player] = { score: 0, multiplier: 1 };
  leaderboard[player].score += amount * leaderboard[player].multiplier;
  localStorage.setItem("chaosLeaderboard", JSON.stringify(leaderboard));
  updateLeaderboardUI();
}

// Set multiplier (from donations)
function setMultiplier(player, mult, duration=10000) {
  if(!leaderboard[player]) leaderboard[player] = { score: 0, multiplier: 1 };
  leaderboard[player].multiplier = mult;
  updateLeaderboardUI();

  // Reset after duration
  setTimeout(()=>{
    leaderboard[player].multiplier = 1;
    updateLeaderboardUI();
  }, duration);
}

// Init UI on load
window.addEventListener("load", updateLeaderboardUI);
