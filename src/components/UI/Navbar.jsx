import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Dashboard", path: "/" },
  { name: "Analyzer", path: "/analyzer" },
  { name: "Simulation", path: "/simulation" },
  { name: "Training", path: "/training" },
];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  // 🌙 Dark mode persistence
  useEffect(() => {
    document.body.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // ⌘ Command palette shortcut
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        alert("Command Palette Coming Soon 😎");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `nav-link px-3 py-2 rounded-pill fw-medium position-relative ${
      isActive ? "text-dark bg-success" : "text-light"
    }`;

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{
        background: "rgba(10,10,10,0.75)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        zIndex: 1000,
      }}
    >
      <div className="container">
        {/* BRAND */}
        <Link
          to="/"
          className="navbar-brand fw-bold d-flex align-items-center gap-2 text-success"
        >
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            🔐
          </motion.span>
          PhishEye
        </Link>

        {/* TOGGLE */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* NAV LINKS */}
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            {navItems.map((item, i) => (
              <li key={i} className="nav-item">
                <NavLink to={item.path} className={navLinkClass}>
                  {item.name}
                </NavLink>
              </li>
            ))}

            {/* 🔍 COMMAND PALETTE */}
            <li className="nav-item">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-3 py-2 rounded-pill text-muted"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  cursor: "pointer",
                }}
                onClick={() => alert("Command Palette")}
              >
                ⌘K
              </motion.div>
            </li>

            {/* 🔔 NOTIFICATIONS */}
            <li className="nav-item position-relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                onClick={() => setShowNotif(!showNotif)}
                style={{ cursor: "pointer" }}
              >
                🔔
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 8,
                    height: 8,
                    background: "red",
                    borderRadius: "50%",
                  }}
                />
              </motion.div>

              <AnimatePresence>
                {showNotif && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="position-absolute end-0 mt-2 p-3 rounded"
                    style={{
                      background: "#111",
                      width: 250,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                    }}
                  >
                    <p className="mb-1">🚨 New threat detected</p>
                    <p className="mb-1">⚠ Suspicious login</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* 🌙 DARK MODE */}
            <li className="nav-item">
              <motion.div
                whileHover={{ scale: 1.1 }}
                onClick={() => setDark(!dark)}
                style={{ cursor: "pointer" }}
              >
                {dark ? "🌙" : "☀"}
              </motion.div>
            </li>

            {/* 👤 PROFILE */}
            <li className="nav-item position-relative">
              <motion.img
                whileHover={{ scale: 1.1 }}
                src="https://ui-avatars.com/api/?name=User"
                alt="avatar"
                width="32"
                height="32"
                className="rounded-circle"
                style={{ cursor: "pointer" }}
                onClick={() => setShowMenu(!showMenu)}
              />

              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="position-absolute end-0 mt-2 p-3 rounded"
                    style={{
                      background: "#111",
                      width: 180,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                    }}
                  >
                    <Link to="/profile" className="d-block mb-2 text-light">
                      Profile
                    </Link>
                    <div className="text-danger">Logout</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* 🔴 LIVE STATUS */}
            <li className="nav-item ms-2">
              <motion.span
                className="badge px-3 py-2 rounded-pill"
                style={{
                  background: "rgba(255,0,0,0.15)",
                  color: "#ff4d4f",
                  border: "1px solid rgba(255,0,0,0.3)",
                }}
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                ● Live
              </motion.span>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;