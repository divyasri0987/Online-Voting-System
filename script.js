// ====== Candidate List ======
const candidates = ["A", "B", "C", "D", "E", "F"];

// ====== Vote Data (load from localStorage) ======
let votes = JSON.parse(localStorage.getItem("votes")) || {
  A: 0, B: 0, C: 0, D: 0, E: 0, F: 0
};

// ====== Elements ======
const votingSection = document.getElementById("voting-section");
const resultSection = document.getElementById("result-section");
const resultsContainer = document.getElementById("results-container");

// ====== Check if user already voted ======
if (localStorage.getItem("hasVoted")) {
  // Disable vote buttons
  document.querySelectorAll("#voting-section button").forEach(btn => {
    if (btn.innerText === "Vote") btn.disabled = true;
  });

  // Hide voting section, show result section
  votingSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  updateResults();
}

// ====== Vote Function ======
function vote(candidate) {
  // Check if already voted
  if (localStorage.getItem("hasVoted")) {
    alert("⚠ You have already voted! You cannot vote again.");
    return;
  }

  // Increase vote count
  votes[candidate]++;
  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("hasVoted", "true");

  // Hide voting page and show results
  votingSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  // Show confetti 🎉
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 }
  });

  // Update results
  updateResults();
  
}

// ====== Update Result Box ======
function updateResults() {
  resultsContainer.innerHTML = "";

  let totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  candidates.forEach(c => {
    const percent = totalVotes > 0 ? ((votes[c] / totalVotes) * 100).toFixed(1) : 0;

    const div = document.createElement("div");
    div.classList.add("result");
    div.innerHTML = `
      <strong>Candidate ${c}</strong>: ${votes[c]} votes (${percent}%)
      <div class="bar">
        <div class="fill" style="width: ${percent}%;"></div>
      </div>
    `;
    resultsContainer.appendChild(div);
  });
}

// ====== Reset Votes (Admin Only) ======
function resetVotes() {
  const confirmReset = confirm("⚠ Are you sure you want to reset all votes?");
  if (!confirmReset) return;

  votes = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.removeItem("hasVoted");

  // Enable voting again
  document.querySelectorAll("#voting-section button").forEach(btn => {
    if (btn.innerText === "Vote") btn.disabled = false;
  });

  // Show voting section again
  votingSection.classList.remove("hidden");
  resultSection.classList.add("hidden");

  updateResults();
  alert("✅ All votes have been reset (Admin)");
}