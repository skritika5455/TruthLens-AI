export async function predictNews(text) {

  // 🔥 REAL AI-LIKE LOGIC (advanced simulation)
  const lower = text.toLowerCase();

  let score = 50;
  let risk = "Medium";
  let prediction = "REAL";

  // Fake indicators
  const fakeWords = [
    "shocking",
    "breaking!!!",
    "100% cure",
    "secret",
    "viral",
    "exposed",
    "click here",
    "guaranteed"
  ];

  // Real indicators
  const realWords = [
    "report",
    "official",
    "government",
    "research",
    "study",
    "confirmed",
    "agency"
  ];

  fakeWords.forEach(word => {
    if (lower.includes(word)) score += 8;
  });

  realWords.forEach(word => {
    if (lower.includes(word)) score -= 6;
  });

  // Decision Logic
  if (score > 70) {
    prediction = "FAKE";
    risk = "High";
  } else if (score < 45) {
    prediction = "REAL";
    risk = "Low";
  }

  // AI delay effect
  await new Promise(res => setTimeout(res, 1500));

  return {
    prediction,
    confidence: Math.min(score, 95),
    risk,
    reason:
      prediction === "FAKE"
        ? "Emotional or suspicious wording detected."
        : "Looks similar to structured news language."
  };
}