import React, { useState } from "react";
import SkillForm from "./components/SkillForm";
import CareerSuggestions from "./components/CareerSuggestions";
import Resources from "./components/Resources";
import Hero from "./components/Hero";

export default function App() {
  const [skills, setSkills] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [resources, setResources] = useState([]);

  const handleSubmitSkills = (skillArray) => {
    setSkills(skillArray);
    // simple mapping logic
    const lower = skillArray.map(s => s.toLowerCase());
    const matches = [];

    // rule-based career rules (expandable)
    if (lower.includes("python") || lower.includes("pandas") || lower.includes("numpy") || lower.includes("sql")) {
      matches.push({ role: "Data Analyst", score: 0.9 });
      matches.push({ role: "Machine Learning Engineer (junior)", score: 0.6 });
    }
    if (lower.includes("html") || lower.includes("css") || lower.includes("javascript") || lower.includes("react")) {
      matches.push({ role: "Frontend Developer", score: 0.95 });
      matches.push({ role: "UI Engineer", score: 0.7 });
    }
    if (lower.includes("node") || lower.includes("express") || lower.includes("mongodb") || lower.includes("sql")) {
      matches.push({ role: "Backend Developer", score: 0.9 });
      matches.push({ role: "Full Stack Developer", score: 0.75 });
    }
    if (lower.includes("java") || lower.includes("spring") || lower.includes("kotlin")) {
      matches.push({ role: "Backend/Platform Engineer", score: 0.85 });
    }
    if (lower.includes("figma") || lower.includes("ux") || lower.includes("ui")) {
      matches.push({ role: "Product Designer", score: 0.88 });
    }
    // fallback
    if (matches.length === 0) {
      matches.push({ role: "General Software Engineer", score: 0.6 });
      matches.push({ role: "IT Support / QA", score: 0.5 });
    }

    // deduplicate and sort by score
    const dedup = [];
    const seen = new Set();
    matches.sort((a,b) => b.score - a.score).forEach(m => {
      if (!seen.has(m.role)) {
        seen.add(m.role);
        dedup.push(m);
      }
    });

    setSuggestions(dedup.slice(0,5));

    // sample resources mapping (can be replaced by real API)
    const resourcePool = [
      { tags: ["data"], title: "Intro to Data Analysis with Python", provider: "Coursera", url: "https://coursera.org" },
      { tags: ["ml"], title: "Machine Learning Crash Course", provider: "Google", url: "https://developers.google.com/machine-learning" },
      { tags: ["frontend"], title: "React - The Complete Guide", provider: "Udemy", url: "https://udemy.com" },
      { tags: ["backend"], title: "Node.js Backend Development", provider: "Udemy", url: "https://udemy.com" },
      { tags: ["design"], title: "UI/UX Design Fundamentals", provider: "Coursera", url: "https://coursera.org" }
    ];

    // pick resources based on top match
    const top = dedup[0].role.toLowerCase();
    const chosen = resourcePool.filter(r => {
      if (top.includes("data") || top.includes("machine")) return r.tags.includes("data") || r.tags.includes("ml");
      if (top.includes("frontend") || top.includes("ui")) return r.tags.includes("frontend") || r.tags.includes("design");
      if (top.includes("backend") || top.includes("full")) return r.tags.includes("backend");
      return true;
    }).slice(0,3);

    setResources(chosen);
  };

  return (
    <div className="app">
      <Hero />
      <main className="container">
        <SkillForm onSubmit={handleSubmitSkills} />
        <CareerSuggestions skills={skills} suggestions={suggestions} />
        <Resources resources={resources} />
      </main>
      <footer className="footer">
        <div>DreamCoders • Personalized AI Career Advisor (Prototype)</div>
        <div>Tip: try skills like <strong>Python, SQL, React</strong></div>
      </footer>
    </div>
  );
}
