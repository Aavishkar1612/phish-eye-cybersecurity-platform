import React from "react";

const Card = ({
  title,
  subtitle,
  icon = null,
  children,
  footer = null,
  className = "",
  loading = false,
  variant = "dark",
  hover = true,
}) => {
  const variantClasses = {
    dark: "bg-dark text-light border-secondary",
    success:
      "bg-success-subtle text-light border-success",
    warning:
      "bg-warning-subtle text-dark border-warning",
    danger:
      "bg-danger-subtle text-light border-danger",
    info: "bg-info-subtle text-dark border-info",
  };

  return (
    <div
      className={`
        card
        ${variantClasses[variant] || variantClasses.dark}
        border
        shadow-sm
        rounded-4
        overflow-hidden
        ${hover ? "card-hover-effect" : ""}
        ${className}
      `}
      style={{
        transition:
          "transform 0.25s ease, box-shadow 0.25s ease",
        backdropFilter: "blur(10px)",
      }}
      onMouseEnter={(e) => {
        if (hover) {
          e.currentTarget.style.transform =
            "translateY(-4px)";
          e.currentTarget.style.boxShadow =
            "0 8px 24px rgba(0,0,0,0.25)";
        }
      }}
      onMouseLeave={(e) => {
        if (hover) {
          e.currentTarget.style.transform =
            "translateY(0)";
          e.currentTarget.style.boxShadow =
            "";
        }
      }}
    >
      <div className="card-body p-4">
        {/* Header */}
        {(title || subtitle) && (
          <div className="mb-3">
            <div className="d-flex align-items-center gap-2 flex-wrap">
              {icon && (
                <span
                  style={{
                    fontSize: "1.2rem",
                  }}
                >
                  {icon}
                </span>
              )}

              {title && (
                <h5 className="card-title mb-0 fw-bold text-success">
                  {title}
                </h5>
              )}
            </div>

            {subtitle && (
              <p className="small text-secondary mt-1 mb-0">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading ? (
          <div>
            <div className="placeholder-glow mb-2">
              <span className="placeholder col-12"></span>
            </div>
            <div className="placeholder-glow mb-2">
              <span className="placeholder col-10"></span>
            </div>
            <div className="placeholder-glow">
              <span className="placeholder col-8"></span>
            </div>
          </div>
        ) : (
          children
        )}
      </div>

      {/* Footer */}
      {footer && (
        <div className="card-footer border-top border-secondary bg-transparent">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;