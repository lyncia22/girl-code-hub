import React from "react";

function ChallengeCard({ challenge }) {
  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <h3>{challenge.title}</h3>
      <p>{challenge.description}</p>
      <p style={{ fontWeight: "500", color: "#4f46e5" }}>Deadline: {challenge.deadline}</p>
      <button style={{ marginTop: "0.5rem" }}>Participate</button>
    </div>
  );
}

export default ChallengeCard;
