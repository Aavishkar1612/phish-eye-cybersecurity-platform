export const calculateRisk = (text) => {
  let score = 0;

  const suspiciousWords = [
    "urgent",
    "verify",
    "password",
    "bank",
    "click",
    "login",
    "account",
    "suspended",
    "update",
  ];

  const lowerText = text.toLowerCase();

  suspiciousWords.forEach((word) => {
    if (lowerText.includes(word)) {
      score += 10;
    }
  });

  // Check for links
  if (text.includes("http://")) score += 20;
  if (text.includes("@")) score += 5;

  return Math.min(score, 100);
};