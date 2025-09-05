import React from "react";
import ProjectCard from "../components/ProjectCard";

const dummyUser = {
  name: "Jane Doe",
  avatar: "https://i.pravatar.cc/150?img=32",
  bio: "Frontend developer and React enthusiast. Loves teaching coding and sharing projects with the community.",
  skills: ["React", "JavaScript", "HTML", "CSS", "Node.js"],
  github: "https://github.com/janedoe",
  recentProjects: [
    { id: 1, title: "Portfolio Website", description: "A personal portfolio built with React.", github: "#" },
    { id: 2, title: "Weather App", description: "Fetch weather using OpenWeather API.", github: "#" },
  ],
};

function Profile() {
  return (
    <div className="container">
      {/* Profile Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "2rem", gap: "1.5rem" }}>
        <img
          src={dummyUser.avatar}
          alt="Avatar"
          style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover" }}
        />
        <div>
          <h1>{dummyUser.name}</h1>
          <p>{dummyUser.bio}</p>
          <a href={dummyUser.github} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "0.5rem", color: "#4f46e5" }}>
            GitHub Profile
          </a>
        </div>
      </div>

      {/* Skills */}
      <section style={{ marginBottom: "2rem" }}>
        <h2>Skills</h2>
        <ul style={{ listStyle: "none", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {dummyUser.skills.map((skill) => (
            <li key={skill} style={{ backgroundColor: "#4f46e5", color: "#fff", padding: "0.4rem 0.8rem", borderRadius: "5px", fontSize: "0.9rem" }}>
              {skill}
            </li>
          ))}
        </ul>
      </section>

      {/* Recent Projects */}
      <section style={{ marginBottom: "2rem" }}>
        <h2>Recent Projects</h2>
        <div className="grid-3">
          {dummyUser.recentProjects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Profile;

