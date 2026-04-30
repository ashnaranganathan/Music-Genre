document.getElementById("btn").addEventListener("click", () => {

  const q1 = document.getElementById("q1").value;
  const q2 = document.getElementById("q2").value;
  const q3 = document.getElementById("q3").value;
  const q4 = document.getElementById("q4").value;
  const q5 = document.getElementById("q5").value;

  if (!q1 || !q2 || !q3 || !q4 || !q5) {
    alert("Answer all questions!");
    return;
  }

  let scores = {
    indie: 0,
    hiphop: 0,
    pop: 0,
    rnb: 0,
    rock: 0,
    lofi: 0,
    edm: 0,
    classical: 0,
    world: 0,
    country: 0,
    experimental: 0
  };

  // 🎯 SCORING SYSTEM

  // vibe
  if (q1 === "night") { scores.indie += 2; scores.rnb += 2; }
  if (q1 === "gym") { scores.hiphop += 3; scores.rock += 1; scores.edm += 1; }
  if (q1 === "study") { scores.lofi += 3; scores.classical += 2; }
  if (q1 === "party") { scores.edm += 3; scores.pop += 2; }

  // energy
  if (q2 === "low") { scores.lofi += 2; scores.classical += 2; }
  if (q2 === "mid") { scores.pop += 2; scores.rnb += 1; }
  if (q2 === "high") { scores.hiphop += 2; scores.rock += 2; scores.edm += 2; }

  // sound
  if (q3 === "soft") { scores.indie += 2; scores.rnb += 2; scores.classical += 1; }
  if (q3 === "beats") { scores.hiphop += 3; scores.edm += 2; }
  if (q3 === "upbeat") { scores.pop += 3; }
  if (q3 === "raw") { scores.rock += 3; scores.experimental += 2; }

  // discovery
  if (q4 === "tiktok") { scores.pop += 2; }
  if (q4 === "friends") { scores.hiphop += 1; scores.pop += 1; }
  if (q4 === "deep") { scores.indie += 2; scores.experimental += 2; scores.world += 2; }

  // mood
  if (q5 === "happy") { scores.pop += 2; scores.edm += 1; }
  if (q5 === "sad") { scores.rnb += 2; scores.indie += 1; }
  if (q5 === "focus") { scores.lofi += 2; scores.classical += 2; }
  if (q5 === "hype") { scores.hiphop += 2; scores.edm += 2; }

  // find top genre
  const topGenre = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  localStorage.setItem("genreResult", topGenre);

  window.location.href = "result.html";
});