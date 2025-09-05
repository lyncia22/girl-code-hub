import React from "react";

function ResourceCard({ resource }) {
  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      <p style={{ fontWeight: "500", color: "#4f46e5" }}>Level: {resource.level}</p>
      <a href={resource.url} target="_blank" style={{ color: "#fff", backgroundColor: "#4f46e5", padding: "0.5rem 1rem", borderRadius: "5px", display: "inline-block", marginTop: "0.5rem" }}>
        View Resource
      </a>
    </div>
  );
}

export default ResourceCard;
