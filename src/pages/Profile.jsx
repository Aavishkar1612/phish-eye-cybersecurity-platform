import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useDropzone } from "react-dropzone";

import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

import {
  getProfile,
  updateProfile,
} from "../services/profileService";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [score, setScore] = useState(0);
  const [toast, setToast] = useState({ msg: "", type: "" });

  const [activity] = useState([
    { text: "Detected phishing email", type: "danger", time: "2h ago" },
    { text: "Completed training", type: "success", time: "1d ago" },
    { text: "Unsafe login blocked", type: "warning", time: "2d ago" },
  ]);

  // 🔥 Load profile (handles service structure)
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");

      const res = await getProfile();

      if (!res.success) {
        setError(res.error || "Failed to load profile");
        setLoading(false);
        return;
      }

      setUser(res.data);
      setFormData(res.data);
      setLoading(false);
    };

    load();
  }, []);

  // 🔥 Score animation
  useEffect(() => {
    if (!user) return;

    let i = 0;
    const interval = setInterval(() => {
      i += 2;
      if (i >= user.riskAwarenessScore) {
        i = user.riskAwarenessScore;
        clearInterval(interval);
      }
      setScore(i);
    }, 15);

    return () => clearInterval(interval);
  }, [user]);

  const showToast = (msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "" }), 2500);
  };

  // 🔥 Unified input handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // 🔥 Optimistic save with rollback
  const handleSave = async () => {
    const prev = user;

    setSaving(true);
    setUser(formData);
    setIsEditing(false);
    showToast("Saved instantly ⚡", "success");

    const res = await updateProfile(formData);

    if (!res.success) {
      setUser(prev);
      showToast(res.error || "Failed to save", "danger");
    }

    setSaving(false);
  };

  // 🔥 Dropzone avatar (with cleanup)
  const onDrop = (files) => {
    const file = files[0];
    if (!file) return;

    const preview = URL.createObjectURL(file);

    setFormData((prev) => ({
      ...prev,
      avatar: preview,
    }));

    showToast("Avatar updated", "success");
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  // 🔥 Smart insights
  const insights = [];
  if (!formData?.twoFA) insights.push("Enable 2FA to boost score +10 🔐");
  if (formData?.trainingsCompleted < 10)
    insights.push("Complete training to reach Excellent 🚀");

  // 🔥 Loading UI
  if (loading) {
    return (
      <div className="container py-4 text-center">
        <Skeleton height={120} width={120} circle />
        <Skeleton height={30} className="mt-3" />
        <Skeleton count={5} />
      </div>
    );
  }

  // 🔥 Error UI
  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Toast */}
      {toast.msg && (
        <div className={`alert alert-${toast.type}`}>
          {toast.msg}
        </div>
      )}

      {/* HEADER */}
      <div className="d-flex justify-content-between mb-4">
        <h2 className="fw-bold">👤 Security Profile</h2>

        <Button
          text={isEditing ? "Cancel" : "Edit"}
          variant={isEditing ? "secondary" : "warning"}
          onClick={() => setIsEditing(!isEditing)}
        />
      </div>

      {/* AVATAR */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-4"
      >
        <div {...getRootProps()} style={{ cursor: "pointer" }}>
          <input {...getInputProps()} />

          <img
            src={formData.avatar}
            alt="avatar"
            className="rounded-circle shadow"
            width="120"
          />

          {isEditing && (
            <p className="text-muted mt-2">
              Drag & drop or click to change
            </p>
          )}
        </div>
      </motion.div>

      <div className="row g-4">
        {/* USER INFO */}
        <div className="col-lg-6">
          <motion.div initial={{ x: -40 }} animate={{ x: 0 }}>
            <Card title="User Info">
              {["name", "email", "role"].map((f) => (
                <input
                  key={f}
                  name={f}
                  className="form-control mb-2"
                  value={formData[f]}
                  disabled={!isEditing}
                  onChange={handleChange}
                />
              ))}
            </Card>
          </motion.div>
        </div>

        {/* SECURITY */}
        <div className="col-lg-6">
          <motion.div initial={{ x: 40 }} animate={{ x: 0 }}>
            <Card title="Security">
              <p className="fw-bold">Score: {score}%</p>

              <div className="progress">
                <motion.div
                  className="progress-bar bg-success"
                  animate={{ width: `${score}%` }}
                />
              </div>

              <div className="form-check mt-3">
                <input
                  type="checkbox"
                  name="twoFA"
                  checked={formData.twoFA}
                  disabled={!isEditing}
                  onChange={handleChange}
                />
                <label className="ms-2">Enable 2FA</label>
              </div>

              {isEditing && (
                <Button
                  text={saving ? "Saving..." : "Save Changes"}
                  onClick={handleSave}
                />
              )}
            </Card>
          </motion.div>
        </div>
      </div>

      {/* TIMELINE */}
      <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Card title="🕘 Activity Timeline">
          {activity.map((item, i) => (
            <div key={i} className="d-flex mb-3">
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background:
                    item.type === "danger"
                      ? "red"
                      : item.type === "success"
                      ? "green"
                      : "orange",
                  marginRight: 10,
                  marginTop: 6,
                }}
              />
              <div>
                <div>{item.text}</div>
                <small className="text-muted">{item.time}</small>
              </div>
            </div>
          ))}
        </Card>
      </motion.div>

      {/* INSIGHTS */}
      <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Card title="🧠 Smart Insights">
          {insights.length === 0 ? (
            <p>All good 🎉</p>
          ) : (
            insights.map((i, idx) => <p key={idx}>👉 {i}</p>)
          )}
        </Card>
      </motion.div>

      {/* ACTIONS */}
      <div className="mt-4 d-flex gap-3">
        <Button text="Training" onClick={() => navigate("/training")} />
        <Button text="Analyzer" onClick={() => navigate("/analyzer")} />
      </div>
    </div>
  );
};

export default Profile;