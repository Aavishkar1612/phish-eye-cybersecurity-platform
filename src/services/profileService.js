// services/profileService.js

// 🔧 Config (easy to switch to real API later)
const API_BASE_URL = "https://api.example.com"; // replace later
const USE_MOCK = true;

// ⏳ Reusable delay (simulates network)
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// 🧠 Mock Data (acts like backend DB)
let mockProfile = {
  id: "user_001",
  name: "Aavishkar Bhosale",
  email: "aavishkar@example.com",
  role: "Security Analyst",
  level: "Intermediate",
  trainingsCompleted: 8,
  threatsDetected: 27,
  riskAwarenessScore: 86,
  lastLogin: "Today, 5:30 PM",
  avatar: "https://ui-avatars.com/api/?name=Aavishkar+Bhosale",
  twoFA: false,
  loginAlerts: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// 📦 Standard response formatter
const formatResponse = (data, success = true, error = null) => ({
  success,
  data,
  error,
});

// ❌ Simulate random API failure (real-world behavior)
const simulateFailure = () => Math.random() < 0.1; // 10% failure rate

// 🔍 Get Profile
export const getProfile = async () => {
  try {
    await delay(800 + Math.random() * 500);

    if (simulateFailure()) {
      throw new Error("Network error: Failed to fetch profile");
    }

    if (USE_MOCK) {
      return formatResponse(mockProfile);
    }

    // 🚀 Real API (future)
    const res = await fetch(`${API_BASE_URL}/profile`);
    if (!res.ok) throw new Error("Failed to fetch profile");

    const data = await res.json();
    return formatResponse(data);
  } catch (error) {
    console.error("getProfile error:", error.message);
    return formatResponse(null, false, error.message);
  }
};

// ✏️ Update Profile
export const updateProfile = async (updatedData) => {
  try {
    await delay(1000 + Math.random() * 500);

    if (simulateFailure()) {
      throw new Error("Server error: Failed to update profile");
    }

    // 🧪 Basic validation (simulate backend validation)
    if (!updatedData.name || !updatedData.email) {
      throw new Error("Name and Email are required");
    }

    if (!/\S+@\S+\.\S+/.test(updatedData.email)) {
      throw new Error("Invalid email format");
    }

    if (USE_MOCK) {
      mockProfile = {
        ...mockProfile,
        ...updatedData,
        updatedAt: new Date().toISOString(),
      };

      return formatResponse(mockProfile);
    }

    // 🚀 Real API (future)
    const res = await fetch(`${API_BASE_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (!res.ok) throw new Error("Update failed");

    const data = await res.json();
    return formatResponse(data);
  } catch (error) {
    console.error("updateProfile error:", error.message);
    return formatResponse(null, false, error.message);
  }
};

// 🔐 Toggle Security Settings (extra realistic feature)
export const toggleSecuritySetting = async (key, value) => {
  try {
    await delay(500);

    if (!["twoFA", "loginAlerts"].includes(key)) {
      throw new Error("Invalid setting key");
    }

    mockProfile[key] = value;
    mockProfile.updatedAt = new Date().toISOString();

    return formatResponse(mockProfile);
  } catch (error) {
    console.error("toggleSecuritySetting error:", error.message);
    return formatResponse(null, false, error.message);
  }
};

// 📊 Get Profile Insights (AI-like feature 😎)
export const getProfileInsights = async () => {
  try {
    await delay(600);

    const insights = [];

    if (!mockProfile.twoFA) {
      insights.push("Enable 2FA to increase your security score");
    }

    if (mockProfile.riskAwarenessScore < 70) {
      insights.push("Complete training to improve awareness score");
    }

    if (mockProfile.threatsDetected > 20) {
      insights.push("High threat activity detected recently");
    }

    return formatResponse(insights);
  } catch (error) {
    return formatResponse(null, false, error.message);
  }
};