import React from "react";
import "./StatCard.css";

function StatCard({ title, value, icon: Icon, color, change }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div>
          <p className="stat-title">{title}</p>
          <h2 className="stat-value">{value}</h2>
        </div>

        <div className="stat-icon" style={{ color: color }}>
          {Icon && <Icon size={25} />}
        </div>
      </div>

      <p className="stat-change">{change}</p>
    </div>
  );
}

export default StatCard;
