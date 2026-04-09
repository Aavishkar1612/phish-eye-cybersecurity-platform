import React from "react";

const Loader = ({
  text = "Loading...",
  variant = "spinner",
  fullScreen = false,
  size = "md",
  className = "",
}) => {
  const spinnerSize =
    size === "sm"
      ? "spinner-border-sm"
      : size === "lg"
      ? ""
      : "";

  const renderLoader = () => {
    switch (variant) {
      case "dots":
        return (
          <div className="d-flex gap-2">
            <span className="spinner-grow spinner-grow-sm text-success" />
            <span className="spinner-grow spinner-grow-sm text-warning" />
            <span className="spinner-grow spinner-grow-sm text-danger" />
          </div>
        );

      case "bar":
        return (
          <div
            className="progress w-100"
            style={{
              maxWidth: "300px",
              height: "10px",
            }}
          >
            <div
              className="progress-bar progress-bar-striped progress-bar-animated bg-success"
              style={{ width: "100%" }}
            />
          </div>
        );

      default:
        return (
          <div
            className={`spinner-border text-success ${spinnerSize}`}
            role="status"
            aria-live="polite"
          >
            <span className="visually-hidden">
              {text}
            </span>
          </div>
        );
    }
  };

  const content = (
    <div
      className={`d-flex flex-column justify-content-center align-items-center gap-3 py-4 ${className}`}
    >
      {renderLoader()}
      <small className="text-secondary fw-medium">
        {text}
      </small>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
        style={{
          background:
            "rgba(0, 0, 0, 0.65)",
          zIndex: 9999,
          backdropFilter: "blur(4px)",
        }}
      >
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;