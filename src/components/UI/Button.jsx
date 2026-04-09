import React from "react";

const Button = ({
  text,
  onClick,
  variant = "success",
  className = "",
  type = "button",
  disabled = false,
  loading = false,
  icon = null,
  fullWidth = false,
  size = "md",
}) => {
  const sizeClass =
    size === "sm"
      ? "btn-sm"
      : size === "lg"
      ? "btn-lg"
      : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-disabled={disabled || loading}
      className={`
        btn btn-${variant}
        ${sizeClass}
        ${fullWidth ? "w-100" : ""}
        fw-semibold
        shadow-sm
        d-inline-flex
        align-items-center
        justify-content-center
        gap-2
        px-3 py-2
        rounded-3
        transition-all
        ${className}
      `}
      style={{
        minHeight: "44px",
        transition: "all 0.25s ease",
      }}
    >
      {loading ? (
        <>
          <span
            className="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
          Loading...
        </>
      ) : (
        <>
          {icon && (
            <span className="d-flex align-items-center">
              {icon}
            </span>
          )}
          {text}
        </>
      )}
    </button>
  );
};

export default Button;