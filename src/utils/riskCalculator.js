export const calculateRisk = (
  text = ""
) => {
  const lowerText =
    text.toLowerCase();

  let score = 0;
  let reasons = [];

  const weightedKeywords = {
    urgent: 12,
    verify: 10,
    password: 15,
    bank: 12,
    click: 8,
    login: 10,
    account: 8,
    suspended: 15,
    update: 8,
    otp: 12,
    reset: 10,
    immediately: 15,
    warning: 10,
    failed: 8,
  };

  // keyword scoring
  Object.entries(
    weightedKeywords
  ).forEach(
    ([word, weight]) => {
      if (
        lowerText.includes(
          word
        )
      ) {
        score += weight;
        reasons.push(
          `Suspicious keyword detected: "${word}"`
        );
      }
    }
  );

  // insecure link
  if (
    lowerText.includes(
      "http://"
    )
  ) {
    score += 20;
    reasons.push(
      "Insecure HTTP link detected"
    );
  }

  // suspicious @ symbol
  if (
    lowerText.includes("@")
  ) {
    score += 8;
    reasons.push(
      "Contains @ symbol which may hide real destination"
    );
  }

  // fake urgency / fear
  const urgencyPatterns =
    [
      "immediately",
      "urgent action",
      "within 24 hours",
      "suspended",
      "locked",
    ];

  urgencyPatterns.forEach(
    (pattern) => {
      if (
        lowerText.includes(
          pattern
        )
      ) {
        score += 10;
        reasons.push(
          `Urgency tactic used: "${pattern}"`
        );
      }
    }
  );

  // excessive caps
  const capsWords =
    text.match(
      /\b[A-Z]{4,}\b/g
    ) || [];

  if (capsWords.length > 2) {
    score += 10;
    reasons.push(
      "Excessive capitalized words detected"
    );
  }

  // excessive punctuation
  const exclamations =
    (
      text.match(/!/g) ||
      []
    ).length;

  if (exclamations > 3) {
    score += 8;
    reasons.push(
      "Excessive exclamation marks"
    );
  }

  // impersonation hints
  const impersonationTerms =
    [
      "paypal",
      "google",
      "microsoft",
      "bank",
      "amazon",
    ];

  impersonationTerms.forEach(
    (brand) => {
      if (
        lowerText.includes(
          brand
        )
      ) {
        score += 10;
        reasons.push(
          `Possible brand impersonation: ${brand}`
        );
      }
    }
  );

  const finalScore =
    Math.min(score, 100);

  const severity =
    finalScore >= 80
      ? "Critical"
      : finalScore >= 60
      ? "High"
      : finalScore >= 40
      ? "Moderate"
      : "Low";

  return {
    score: finalScore,
    severity,
    reasons,
  };
};