// services/profileService.js
import axios from "axios";

// 🔧 Config
const API_BASE_URL = "https://api.example.com";
const USE_MOCK = true;
const FAILURE_RATE = 0.1;

// ⚡ Axios Instance (ready for auth tokens later)
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

// ⏳ Delay utility
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// 🔁 Retry Wrapper (for real-world resilience)
const retry = async (fn, retries = 2) => {
  try {
    return await fn();
  } catch (err) {
    if (retries <= 0) throw err;
    await delay(500);
    return retry(fn, retries - 1);
  }
};

// 📦 Response Formatter
const formatResponse = (data, success = true, error = null) => ({
  success,
  data,
  error,
});

// ❌ Simulate failure
const simulateFailure = () => Math.random() < FAILURE_RATE;

// 🧠 Mock DB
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

// 🧪 Validation Helpers
const validateProfile = (data) => {
  if (!data.name?.trim()) throw new Error("Name is required");
  if (!data.email?.trim()) throw new Error("Email is required");

  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error("Invalid email format");
  }
};

// 🔍 Get Profile
export const getProfile = async () => {
  try {
    await delay(700 + Math.random() * 400);

    if (simulateFailure()) throw new Error("Network error");

    if (USE_MOCK) {
      return formatResponse(mockProfile);
    }

    const res = await retry(() => api.get("/profile"));
    return formatResponse(res.data);
  } catch (error) {
    console.error("getProfile:", error.message);
    return formatResponse(null, false, error.message || "Something went wrong");
  }
};

// ✏️ Update Profile
export const updateProfile = async (updatedData) => {
  try {
    await delay(900);

    if (simulateFailure()) throw new Error("Server error");

    validateProfile(updatedData);

    if (USE_MOCK) {
      mockProfile = {
        ...mockProfile,
        ...updatedData,
        updatedAt: new Date().toISOString(),
      };

      return formatResponse(mockProfile);
    }

    const res = await retry(() =>
      api.put("/profile", updatedData)
    );

    return formatResponse(res.data);
  } catch (error) {
    console.error("updateProfile:", error.message);
    return formatResponse(null, false, error.message);
  }
};

// 🔐 Toggle Security Setting
export const toggleSecuritySetting = async (key, value) => {
  try {
    await delay(400);

    const validKeys = ["twoFA", "loginAlerts"];
    if (!validKeys.includes(key)) {
      throw new Error("Invalid setting key");
    }

    if (USE_MOCK) {
      mockProfile[key] = value;
      mockProfile.updatedAt = new Date().toISOString();
      return formatResponse(mockProfile);
    }

    const res = await api.patch("/profile/security", {
      [key]: value,
    });

    return formatResponse(res.data);
  } catch (error) {
    console.error("toggleSecurity:", error.message);
    return formatResponse(null, false, error.message);
  }
};

// 📊 Profile Insights (Smart AI-like logic)
export const getProfileInsights = async () => {
  try {
    await delay(500);

    const insights = [];

    if (!mockProfile.twoFA) {
      insights.push({
        type: "warning",
        message: "Enable 2FA to boost account security",
      });
    }

    if (mockProfile.riskAwarenessScore < 70) {
      insights.push({
        type: "info",
        message: "Complete trainings to improve awareness score",
      });
    }

    if (mockProfile.threatsDetected > 20) {
      insights.push({
        type: "danger",
        message: "High threat activity detected recently",
      });
    }

    if (insights.length === 0) {
      insights.push({
        type: "success",
        message: "Your profile security looks strong 💪",
      });
    }

    return formatResponse(insights);
  } catch (error) {
    return formatResponse(null, false, error.message);
  }
};