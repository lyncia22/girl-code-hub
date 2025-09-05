import React from "react";
import ChallengeCard from "../components/ChallengeCard";

const dummyChallenges = [
  { id: 1, title: "Build a Todo App", description: "Create a simple todo app with React.", deadline: "2025-09-10" },
  { id: 2, title: "CSS Grid Layout", description: "Design a responsive landing page using CSS Grid.", deadline: "2025-09-15" }
];

function Challenges() {
  return (
    <div className="container">
      <h1>Challenges</h1>
      <div className="grid-3">
        {dummyChallenges.map(c => <ChallengeCard key={c.id} challenge={c} />)}
      </div>
    </div>
  );
}

export default Challenges;
