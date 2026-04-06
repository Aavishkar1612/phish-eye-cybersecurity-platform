import React from "react";

const Card = ({ title, children, className = "" }) => {
  return (
    <div
      className={`card bg-dark text-light border border-secondary shadow-sm ${className}`}
    >
      <div className="card-body">
        {title && <h5 className="card-title text-success">{title}</h5>}
        {children}
      </div>
    </div>
  );
};

export default Card;