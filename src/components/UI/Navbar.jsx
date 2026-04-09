import React from "react";
import {
  Link,
  NavLink,
} from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({
    isActive,
  }) =>
    `nav-link px-3 rounded-3 fw-medium ${
      isActive
        ? "bg-success text-dark"
        : "text-light"
    }`;

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark border-bottom border-secondary sticky-top"
      style={{
        background:
          "rgba(0, 0, 0, 0.9)",
        backdropFilter:
          "blur(10px)",
        zIndex: 1000,
      }}
    >
      <div className="container">
        {/* Brand */}
        <Link
          className="navbar-brand fw-bold text-success d-flex align-items-center gap-2"
          to="/"
        >
          <span>🔐</span>
          <span>PhishEye</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-secondary"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Menu */}
        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={
                  navLinkClass
                }
              >
                Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/analyzer"
                className={
                  navLinkClass
                }
              >
                Analyzer
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/simulation"
                className={
                  navLinkClass
                }
              >
                Simulation
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/training"
                className={
                  navLinkClass
                }
              >
                Training
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/profile"
                className={
                  navLinkClass
                }
              >
                Profile
              </NavLink>
            </li>

            {/* Live Status */}
            <li className="nav-item ms-lg-3">
              <span className="badge bg-danger px-3 py-2 rounded-pill">
                ● Threats Live
              </span>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;