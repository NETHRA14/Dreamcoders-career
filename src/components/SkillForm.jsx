import React, { useState } from "react";

const KNOWN_SKILLS = [
  "python","sql","pandas","numpy","javascript","html","css","react",
  "node","express","mongodb","java","spring","kotlin","figma","ux","ui"
];

export default function SkillForm({ onSubmit }) {
  const [text, setText] = useState("");
  const [resumeSkills, setResumeSkills] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const manual = text.split(",").map(s => s.trim()).filter(Boolean);
    const combined = [...new Set([...manual, ...resumeSkills])];
    onSubmit(combined);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type === "text/plain") {
      const content = await file.text();
      extractSkills(content);
    } else {
      alert("For prototype, please upload a .txt resume file");
    }
  };

  const extractSkills = (content) => {
    const lower = content.toLowerCase();
    const found = KNOWN_SKILLS.filter(skill => lower.includes(skill));
    setResumeSkills(found);
    alert("Extracted skills: " + found.join(", "));
  };

  const sampleFill = (skills) => {
    setText(skills.join(", "));
  };

  return (
    <section className="card">
      <h2>Tell us your skills or Upload Resume</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="e.g. Python, SQL, React"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
        />
        <div className="row">
          <button className="primary" type="submit">Get Suggestions</button>
          <button type="button" className="ghost" onClick={() => sampleFill(["Python","SQL","Pandas"])}>Try: Data</button>
          <button type="button" className="ghost" onClick={() => sampleFill(["HTML","CSS","React"])}>Try: Frontend</button>
        </div>
        <div className="row" style={{marginTop:"10px"}}>
          <input type="file" accept=".txt" onChange={handleFileUpload} />
        </div>
        {resumeSkills.length > 0 && (
          <p className="muted">
            ✅ Extracted from resume: {resumeSkills.join(", ")}
          </p>
        )}
      </form>
    </section>
  );
}
