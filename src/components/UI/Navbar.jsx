import React, { useState, useEffect, useRef } from "react";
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
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  const menuRef = useRef();
  const notifRef = useRef();

  // 🌙 Theme handling (best practice)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // ⌨️ Command Palette (ready for future modal)
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShowMenu(false);
        setShowNotif(false);
        console.log("Open Command Palette 🔍");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // 🖱️ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setShowMenu(false);
      }
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target)
      ) {
        setShowNotif(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `nav-link px-3 py-2 rounded-pill fw-medium ${
      isActive ? "bg-success text-dark" : "text-light"
    }`;

  const notifications = [
    { id: 1, text: "🚨 New threat detected" },
    { id: 2, text: "⚠ Suspicious login attempt" },
  ];

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{
        background: "rgba(10,10,10,0.75)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="container">
        {/* 🔐 BRAND */}
        <Link className="navbar-brand fw-bold text-success d-flex gap-2" to="/">
          <motion.span
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            🔐
          </motion.span>
          PhishEye
        </Link>

        <button className="navbar-toggler border-0" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon" />
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-center gap-3">

            {/* NAV LINKS */}
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink to={item.path} className={navLinkClass}>
                  {item.name}
                </NavLink>
              </li>
            ))}

            {/* 🔍 COMMAND */}
            <li>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-3 py-2 rounded-pill text-muted"
                style={{ background: "rgba(255,255,255,0.05)", cursor: "pointer" }}
              >
                ⌘K
              </motion.div>
            </li>

            {/* 🔔 NOTIFICATIONS */}
            <li ref={notifRef} className="position-relative">
              <motion.div
                whileHover={{ scale: 1.15 }}
                onClick={() => setShowNotif((prev) => !prev)}
                style={{ cursor: "pointer" }}
                aria-label="Notifications"
              >
                🔔
                {notifications.length > 0 && (
                  <span className="position-absolute top-0 end-0 badge bg-danger rounded-circle p-1" />
                )}
              </motion.div>

              <AnimatePresence>
                {showNotif && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="position-absolute end-0 mt-2 p-3 rounded"
                    style={{
                      width: 260,
                      background: "#111",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                    }}
                  >
                    {notifications.map((n) => (
                      <p key={n.id} className="mb-2 text-light small">
                        {n.text}
                      </p>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* 🌙 THEME */}
            <li>
              <motion.div
                whileHover={{ scale: 1.2 }}
                onClick={() => setDark((prev) => !prev)}
                style={{ cursor: "pointer" }}
                aria-label="Toggle theme"
              >
                {dark ? "🌙" : "☀"}
              </motion.div>
            </li>

            {/* 👤 PROFILE */}
            <li ref={menuRef} className="position-relative">
              <motion.img
                whileHover={{ scale: 1.1 }}
                src="https://ui-avatars.com/api/?name=Aavishkar"
                alt="avatar"
                width="32"
                height="32"
                className="rounded-circle"
                style={{ cursor: "pointer" }}
                onClick={() => setShowMenu((prev) => !prev)}
              />

              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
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
                    <div className="text-danger" style={{ cursor: "pointer" }}>
                      Logout
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* 🔴 LIVE */}
            <li>
              <motion.span
                className="badge px-3 py-2 rounded-pill"
                style={{
                  background: "rgba(255,0,0,0.15)",
                  color: "#ff4d4f",
                  border: "1px solid rgba(255,0,0,0.3)",
                }}
                animate={{ opacity: [1, 0.4, 1] }}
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