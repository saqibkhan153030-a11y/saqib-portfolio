
"use client";

import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";

export default function ProfileAdmin() {
  const [skills, setSkills] = useState<
    { id: string; name: string; category: string }[]
  >([]);

  const [name, setName] = useState("Muhammad Saqib Khan");
  const [headline, setHeadline] = useState(
    "Computer Science Student | Software Developer | AI Enthusiast"
  );
  const [intro, setIntro] = useState(
    "A Computer Science student and aspiring software developer interested in building thoughtful products across web, mobile, and AI."
  );
  const [about, setAbout] = useState("");
  const [email, setEmail] = useState("your.email@example.com");
  const [github, setGithub] = useState("https://github.com/");
  const [linkedin, setLinkedin] = useState("https://linkedin.com/");

  // CGPA field: current value is 3.65
  const [cgpa, setCgpa] = useState("3.65");

  const [skill, setSkill] = useState("");
  const [category, setCategory] = useState("Programming Languages");
  const [message, setMessage] = useState("");

  async function load() {
    if (!db) return;

    const [profile, allSkills] = await Promise.all([
      getDocs(collection(db, "profile")),
      getDocs(collection(db, "skills")),
    ]);

    const p = profile.docs.find((d) => d.id === "main")?.data();

    if (p) {
      setName(p.name || name);
      setHeadline(p.headline || headline);
      setIntro(p.intro || intro);
      setAbout(p.about || "");
      setEmail(p.email || email);
      setGithub(p.github || github);
      setLinkedin(p.linkedin || linkedin);
      setCgpa(String(p.cgpa ?? 3.65));
    }

    setSkills(
      allSkills.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as { id: string; name: string; category: string }[]
    );
  }

  useEffect(() => {
    load().catch(() => setMessage("Could not load profile data."));
  }, []);

  async function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!db) return;

    const cgpaValue = Number(cgpa);

    if (!Number.isFinite(cgpaValue) || cgpaValue < 0 || cgpaValue > 4) {
      setMessage("Please enter a valid CGPA between 0 and 4.");
      return;
    }

    try {
      await setDoc(
        doc(db, "profile", "main"),
        {
          name,
          headline,
          intro,
          about,
          email,
          github,
          linkedin,
          cgpa: cgpaValue,
        },
        { merge: true }
      );

      setMessage("Profile and CGPA saved successfully.");
    } catch {
      setMessage("Save failed. Check admin permissions.");
    }
  }

  async function addSkill(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!db || !skill.trim()) return;

    try {
      await addDoc(collection(db, "skills"), {
        name: skill.trim(),
        category,
      });

      setSkill("");
      await load();
      setMessage("Skill added.");
    } catch {
      setMessage("Could not add skill.");
    }
  }

  async function removeSkill(id: string) {
    if (!db || !confirm("Remove this skill?")) return;

    try {
      await deleteDoc(doc(db, "skills", id));
      await load();
      setMessage("Skill removed.");
    } catch {
      setMessage("Could not remove skill.");
    }
  }

  return (
    <>
      <div className="section-kicker">CONTENT / PROFILE</div>

      <h1>Profile & skills</h1>

      <div className="admin-card">
        <h3>Profile basics</h3>

        <form className="admin-form" onSubmit={saveProfile}>
          <label>
            Display name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label>
            Headline
            <input
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </label>

          <label>
            Introduction
            <input
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
            />
          </label>

          <label>
            About text
            <textarea
              rows={4}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />
          </label>

          <label>
            CGPA (out of 4.00)
            <input
              type="number"
              min="0"
              max="4"
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              required
            />
          </label>

          <label>
            Public email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            GitHub URL
            <input
              value={github}
              onChange={(e) => setGithub(e.target.value)}
            />
          </label>

          <label>
            LinkedIn URL
            <input
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
            />
          </label>

          <button className="button button-primary">
            Save profile
          </button>
        </form>
      </div>

      <div className="admin-card">
        <h3>Add a skill</h3>

        <form className="admin-form" onSubmit={addSkill}>
          <label>
            Skill name
            <input
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              required
            />
          </label>

          <label>
            Category
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </label>

          <button className="button button-primary">
            Add skill
          </button>
        </form>
      </div>

      <div className="admin-card">
        <h3>Current skills</h3>

        {skills.map((s) => (
          <div
            key={s.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 0",
              borderBottom: "1px solid var(--line)",
            }}
          >
            <span>
              {s.name} <span className="admin-muted">· {s.category}</span>
            </span>

            <button
              className="text-link"
              onClick={() => removeSkill(s.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {message && (
        <p className="admin-muted" role="status">
          {message}
        </p>
      )}
    </>
  );
}
