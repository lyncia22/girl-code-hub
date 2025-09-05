import React from "react";

function QuestionCard({ question }) {
  return (
    <div className="card">
      <h3>{question.title}</h3>
      <p>{question.body}</p>
      <p><strong>Tags:</strong> {question.tags.join(", ")}</p>
    </div>
  );
}

export default QuestionCard;
