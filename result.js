// Get stored genre
const genre = localStorage.getItem("genreResult");

// All genre data (no songs, just descriptions)
const data = {
  indie: {
    title: "🌙 Indie / Alt",
    desc: "You appreciate emotion, atmosphere, and authenticity. You tend to reflect deeply and enjoy music that feels personal."
  },
  hiphop: {
    title: "🔥 Hip-Hop / Trap",
    desc: "You thrive on rhythm, confidence, and energy. Music for you is motivation and expression."
  },
  pop: {
    title: "☀️ Pop",
    desc: "You enjoy catchy, upbeat, and widely loved music. You value fun, energy, and connection."
  },
  rnb: {
    title: "💜 R&B",
    desc: "You connect with smooth, emotional, and soulful sounds. You feel music deeply."
  },
  rock: {
    title: "⚡ Rock",
    desc: "You like raw, powerful, and expressive music. You’re drawn to intensity and authenticity."
  },
  lofi: {
    title: "🧠 Lo-fi / Chill",
    desc: "You prefer calm, focused, and peaceful music. You value clarity and mental space."
  },
  edm: {
    title: "🎉 EDM",
    desc: "You love energy, movement, and excitement. Music for you is an experience."
  },
  classical: {
    title: "🎻 Classical",
    desc: "You appreciate structure, depth, and complexity. You enjoy thoughtful and immersive sound."
  },
  world: {
    title: "🌍 World / Cultural",
    desc: "You are curious and open-minded. You enjoy exploring different cultures and sounds."
  },
  country: {
    title: "🎸 Country",
    desc: "You enjoy storytelling, emotion, and authenticity. You connect with real-life themes."
  },
  experimental: {
    title: "🧪 Experimental",
    desc: "You like pushing boundaries and discovering unique sounds. You don’t follow trends—you explore."
  }
};

// Fallback if something goes wrong
if (!genre || !data[genre]) {
  document.getElementById("genre").textContent = "No result found";
  document.getElementById("desc").textContent = "Please go back and try again.";
} else {
  const g = data[genre];

  document.getElementById("genre").textContent = g.title;
  document.getElementById("desc").textContent = g.desc;
}

// ✅ Try Again button logic
const resetBtn = document.getElementById("resetBtn");

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    localStorage.removeItem("genreResult"); // clean up
    window.location.href = "index.html";    // go back to quiz
  });
}