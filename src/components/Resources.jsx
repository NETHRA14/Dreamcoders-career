import React from "react";

export default function Resources({ resources }){
  return (
    <section className="card">
      <h2>Recommended Learning Resources</h2>
      {resources.length === 0 ? (
        <p className="muted">Resources appear after suggestions. Try the sample buttons above.</p>
      ) : (
        <div className="resource-grid">
          {resources.map((r, i) => (
            <a key={i} className="resource-card" href={r.url} target="_blank" rel="noreferrer">
              <div className="resource-title">{r.title}</div>
              <div className="resource-meta">{r.provider}</div>
              <div className="resource-cta">Open</div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
