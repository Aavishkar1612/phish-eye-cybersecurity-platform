import React from "react";

const Button = ({
  text,
  onClick,
  variant = "success",
  className = "",
}) => {
  return (
    <button
      className={`btn btn-${variant} fw-semibold ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;