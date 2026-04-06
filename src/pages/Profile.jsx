import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] =
    useState(false);
  const [loading, setLoading] =
    useState(true);
  const [toast, setToast] = useState("");

  const [activityHistory] = useState([
    "Scanned suspicious banking email",
    "Completed medium training quiz",
    "Detected unsafe login URL",
  ]);

  // Simulated API + Auth fetch
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);

      setTimeout(() => {
        setUser({
          name: "Aavishkar Bhosale",
          email: "aavishkar@example.com",
          role: "Security Analyst",
          level: "Intermediate",
          trainingsCompleted: 8,
          threatsDetected: 27,
          riskAwarenessScore: 86,
          lastLogin: "Today, 5:30 PM",
          avatar:
            "https://ui-avatars.com/api/?name=Aavishkar+Bhosale",
          twoFA: true,
          loginAlerts: true,
        });

        setLoading(false);
      }, 1000);
    };

    fetchProfile();
  }, []);

  const getSecurityBadge = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    return "Needs Improvement";
  };

  const handleChange = (e) => {
    const { name, value, type, checked } =
      e.target;

    setUser((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : isNaN(value)
          ? value
          : Number(value),
    }));
  };

  const handleSave = () => {
    if (!user.name || !user.email) {
      setToast(
        "❌ Name and email are required"
      );
      return;
    }

    setIsEditing(false);
    setToast(
      "✅ Profile updated successfully"
    );

    setTimeout(() => setToast(""), 2500);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl =
        URL.createObjectURL(file);

      setUser((prev) => ({
        ...prev,
        avatar: imageUrl,
      }));

      setToast(
        "✅ Profile picture updated"
      );

      setTimeout(() => setToast(""), 2500);
    }
  };

  if (loading) {
    return (
      <div className="container py-4">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Toast */}
      {toast && (
        <div className="alert alert-info">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="mb-4 d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <h2 className="text-accent fw-bold">
            👤 Security Profile
          </h2>
          <p>
            Monitor and update your
            security profile.
          </p>
        </div>

        <Button
          text={
            isEditing
              ? "Cancel"
              : "Edit Profile"
          }
          variant={
            isEditing
              ? "secondary"
              : "warning"
          }
          onClick={() =>
            setIsEditing(!isEditing)
          }
        />
      </div>

      {/* Avatar */}
      <div className="mb-4 text-center">
        <img
          src={user.avatar}
          alt="avatar"
          className="rounded-circle"
          width="120"
          height="120"
        />

        {isEditing && (
          <div className="mt-2">
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={
                handleAvatarUpload
              }
            />
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="row g-4">
        {/* User Info */}
        <div className="col-lg-6">
          <Card title="User Information">
            {[
              "name",
              "email",
              "role",
              "level",
              "lastLogin",
            ].map((field) => (
              <div
                className="mb-3"
                key={field}
              >
                <label className="form-label text-capitalize">
                  {field}
                </label>

                {isEditing ? (
                  <input
                    type="text"
                    className="form-control"
                    name={field}
                    value={user[field]}
                    onChange={
                      handleChange
                    }
                  />
                ) : (
                  <p>
                    <strong>
                      {field}:
                    </strong>{" "}
                    {user[field]}
                  </p>
                )}
              </div>
            ))}
          </Card>
        </div>

        {/* Security */}
        <div className="col-lg-6">
          <Card title="Security Settings">
            <p>
              <strong>
                Awareness Score:
              </strong>{" "}
              {
                user.riskAwarenessScore
              }
              %
            </p>

            <p>
              <strong>
                Status:
              </strong>{" "}
              {
                getSecurityBadge(
                  user.riskAwarenessScore
                )
              }
            </p>

            <div className="progress mt-3">
              <div
                className="progress-bar bg-success"
                style={{
                  width: `${user.riskAwarenessScore}%`,
                }}
              >
                {
                  user.riskAwarenessScore
                }
                %
              </div>
            </div>

            <div className="form-check form-switch mt-4">
              <input
                type="checkbox"
                className="form-check-input"
                name="twoFA"
                checked={user.twoFA}
                onChange={
                  handleChange
                }
              />
              <label>
                Enable 2FA
              </label>
            </div>

            <div className="form-check form-switch">
              <input
                type="checkbox"
                className="form-check-input"
                name="loginAlerts"
                checked={
                  user.loginAlerts
                }
                onChange={
                  handleChange
                }
              />
              <label>
                Login Alerts
              </label>
            </div>

            {isEditing && (
              <div className="mt-3">
                <Button
                  text="Save Changes"
                  onClick={
                    handleSave
                  }
                />
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Activity History */}
      <div className="mt-4">
        <Card title="🕘 Recent Activity">
          <ul className="mb-0 text-start">
            {activityHistory.map(
              (
                activity,
                index
              ) => (
                <li key={index}>
                  {activity}
                </li>
              )
            )}
          </ul>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-4">
        <Card title="⚡ Quick Actions">
          <div className="d-flex flex-wrap gap-3">
            <Button
              text="Go to Training"
              variant="warning"
              onClick={() =>
                navigate(
                  "/training"
                )
              }
            />

            <Button
              text="Open Analyzer"
              onClick={() =>
                navigate(
                  "/analyzer"
                )
              }
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile;