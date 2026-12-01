
"use client";

import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import type { Project } from "@/types";

const empty: Project = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  category: "Web Development",
  technologies: [],
  thumbnail: "",
  screenshots: [],
  githubUrl: "",
  liveUrl: "",
  featured: false,
  status: "draft",
};

export default function ProjectsAdmin() {
  const [items, setItems] = useState<Project[]>([]);
  const [form, setForm] = useState<Project>(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    if (!db) return;

    const snap = await getDocs(collection(db, "projects"));

    setItems(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      } as Project))
    );
  }

  useEffect(() => {
    load().catch(() =>
      setMessage("Could not load projects. Check Firebase configuration.")
    );
  }, []);

  function change<K extends keyof Project>(key: K, value: Project[K]) {
    setForm((old) => ({ ...old, [key]: value }));
  }

  function edit(project: Project) {
    setForm({
      ...project,
      technologies: project.technologies || [],
      screenshots: project.screenshots || [],
    });

    setEditing(project.id || null);
    setMessage("");
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!db) return;

    setBusy(true);
    setMessage("");

    try {
      const data = {
        ...form,
        slug: form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
        technologies: form.technologies,
        updatedAt: serverTimestamp(),
      };

      if (editing) {
        await updateDoc(doc(db, "projects", editing), data);
      } else {
        await addDoc(collection(db, "projects"), {
          ...data,
          createdAt: serverTimestamp(),
        });
      }

      setForm(empty);
      setEditing(null);

      await load();

      setMessage("Project saved successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Project save failed."
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!db || !confirm("Delete this project permanently?")) return;

    try {
      await deleteDoc(doc(db, "projects", id));
      await load();
      setMessage("Project deleted.");
    } catch {
      setMessage("Delete failed. Check administrator permissions.");
    }
  }

  function clearForm() {
    setForm(empty);
    setEditing(null);
    setMessage("");
  }

  return (
    <>
      <div className="section-kicker">CONTENT / PROJECTS</div>

      <h1>Projects</h1>

      <p className="admin-muted">
        Create, edit, publish and manage your project case studies.
      </p>

      <div className="admin-card">
        <h3>{editing ? "Edit project" : "Add a project"}</h3>

        <form className="admin-form" onSubmit={save}>
          <label>
            Project title
            <input
              required
              value={form.title}
              onChange={(e) => change("title", e.target.value)}
              placeholder="e.g. Borrowly"
            />
          </label>

          <label>
            URL slug
            <input
              required
              value={form.slug}
              onChange={(e) => change("slug", e.target.value)}
              placeholder="my-project"
            />
          </label>

          <label>
            Short description
            <input
              required
              value={form.shortDescription}
              onChange={(e) => change("shortDescription", e.target.value)}
            />
          </label>

          <label>
            Full description
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => change("description", e.target.value)}
            />
          </label>

          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => change("category", e.target.value)}
            >
              {[
                "Web Development",
                "Mobile Applications",
                "AI / Machine Learning",
                "Java & DSA",
                "Other Projects",
              ].map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label>
            Technologies (comma separated)
            <input
              value={form.technologies.join(", ")}
              onChange={(e) =>
                change(
                  "technologies",
                  e.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean)
                )
              }
              placeholder="Next.js, TypeScript, Firebase"
            />
          </label>

          <label>
            Thumbnail image path
            <input
              value={form.thumbnail}
              onChange={(e) => change("thumbnail", e.target.value)}
              placeholder="/projects/my-project.png"
            />
          </label>

          <p className="admin-muted">
            Add your image manually inside the public/projects folder.
            Then enter its path above, for example /projects/borrowly.png.
          </p>

          <label>
            GitHub URL
            <input
              value={form.githubUrl}
              onChange={(e) => change("githubUrl", e.target.value)}
              placeholder="https://github.com/username/project"
            />
          </label>

          <label>
            Live demo URL
            <input
              value={form.liveUrl}
              onChange={(e) => change("liveUrl", e.target.value)}
              placeholder="https://your-project.vercel.app"
            />
          </label>

          <label>
            Status
            <select
              value={form.status}
              onChange={(e) =>
                change("status", e.target.value as Project["status"])
              }
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>

          <label>
            <span>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => change("featured", e.target.checked)}
              />
              Featured project
            </span>
          </label>

          <div className="hero-actions">
            <button className="button button-primary" disabled={busy}>
              {busy ? "Saving..." : editing ? "Update project" : "Save project"}
            </button>

            <button
              type="button"
              className="button button-secondary"
              onClick={clearForm}
            >
              Clear
            </button>
          </div>
        </form>

        {message && (
          <p className="admin-muted" role="status">
            {message}
          </p>
        )}
      </div>

      <div className="admin-card">
        <h3>Existing projects ({items.length})</h3>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((project) => (
              <tr key={project.id}>
                <td>{project.title}</td>
                <td>{project.category}</td>
                <td>{project.status}</td>
                <td>
                  <button
                    className="text-link"
                    onClick={() => edit(project)}
                  >
                    Edit
                  </button>

                  {" · "}

                  <button
                    className="text-link"
                    onClick={() => remove(project.id!)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
