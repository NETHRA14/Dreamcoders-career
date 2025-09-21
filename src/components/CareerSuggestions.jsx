import React from "react";

function percent(score){
  return Math.round(score * 100);
}

export default function CareerSuggestions({ skills, suggestions }){
  return (
    <section className="card">
      <h2>Career Suggestions</h2>
      {skills.length === 0 ? (
        <p className="muted">Enter skills above to get suggestions.</p>
      ) : (
        <>
          <div className="skills">
            <strong>Skills:</strong> {skills.join(", ")}
          </div>
          <ul className="suggestions">
            {suggestions.map((s, i) => (
              <li key={i} className="suggestion">
                <div className="role">{s.role}</div>
                <div className="score">
                  <div className="bar">
                    <div className="fill" style={{ width: `${percent(s.score)}%` }} />
                  </div>
                  <div className="percent">{percent(s.score)}%</div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
