// Fake Live Score (auto updates)
setInterval(() => {
  let score = Math.floor(Math.random() * 200);
  let wickets = Math.floor(Math.random() * 10);
  let over = (Math.random() * 20).toFixed(1);

  document.getElementById("liveScore").innerText =
    `Score: ${score}/${wickets}  Overs: ${over}`;
}, 2000);

// Simple Win Prediction
function predictWin() {
  let score = Math.floor(Math.random() * 200);
  let probability = Math.min(100, Math.max(0, (score / 200) * 100));

  document.getElementById("prediction").innerText =
    `Win Probability: ${probability.toFixed(2)}%`;
}
