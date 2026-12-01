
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

type CertificateRecord = {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  fileUrl: string;
  status?: "draft" | "published";
};

export default function CertificationsAdmin() {
  const [records, setRecords] = useState<CertificateRecord[]>([]);
  const [name, setName] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("published");
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    if (!db) return;

    const snap = await getDocs(collection(db, "certifications"));

    setRecords(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      } as CertificateRecord))
    );
  }

  useEffect(() => {
    load().catch(() =>
      setMessage("Could not load certificates. Check Firebase setup.")
    );
  }, []);

  function clearForm() {
    setName("");
    setIssuer("");
    setDate("");
    setFileUrl("");
    setStatus("published");
    setEditing(null);
    setMessage("");
  }

  function edit(record: CertificateRecord) {
    setName(record.name);
    setIssuer(record.issuer);
    setDate(record.date || "");
    setFileUrl(record.fileUrl);
    setStatus(record.status || "published");
    setEditing(record.id);
    setMessage("");
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!db) return;

    if (!fileUrl.trim().startsWith("/certificates/")) {
      setMessage(
        "Please enter a valid public path, for example /certificates/internship.pdf"
      );
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const data = {
        name: name.trim(),
        issuer: issuer.trim(),
        date: date.trim(),
        fileUrl: fileUrl.trim(),
        status,
        updatedAt: serverTimestamp(),
      };

      if (editing) {
        await updateDoc(doc(db, "certifications", editing), data);
      } else {
        await addDoc(collection(db, "certifications"), {
          ...data,
          createdAt: serverTimestamp(),
        });
      }

      clearForm();
      await load();

      setMessage("Certificate saved successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Certificate save failed."
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(record: CertificateRecord) {
    if (!db || !confirm("Delete this certificate record?")) return;

    try {
      await deleteDoc(doc(db, "certifications", record.id));
      await load();
      setMessage("Certificate record deleted.");
    } catch {
      setMessage("Delete failed. Check admin permissions.");
    }
  }

  return (
    <>
      <div className="section-kicker">CONTENT / CERTIFICATES</div>

      <h1>Certificates & experience</h1>

      <p className="admin-muted">
        Manage your certificate details and PDF paths.
      </p>

      <div className="admin-card">
        <h3>{editing ? "Edit certificate" : "Add a certificate"}</h3>

        <form className="admin-form" onSubmit={submit}>
          <label>
            Certificate title
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Frontend Developer Internship"
            />
          </label>

          <label>
            Issuing organization
            <input
              required
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              placeholder="Organization or institute name"
            />
          </label>

          <label>
            Date / duration
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g. June - August 2026"
            />
          </label>

          <label>
            PDF file path
            <input
              required
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              placeholder="/certificates/internship.pdf"
            />
          </label>

          <p className="admin-muted">
            First put your PDF inside public/certificates, then enter its
            path above. Example: /certificates/internship.pdf
          </p>

          <label>
            Publication status
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "draft" | "published")
              }
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>

          <div className="hero-actions">
            <button className="button button-primary" disabled={busy}>
              {busy ? "Saving..." : editing ? "Update certificate" : "Save certificate"}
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
        <h3>Saved certificates ({records.length})</h3>

        {records.length === 0 ? (
          <p className="admin-muted">
            No Firebase certificates added yet. Your existing experience
            letter is already included in the portfolio.
          </p>
        ) : (
          records.map((record) => (
            <div
              key={record.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 18,
                padding: "13px 0",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div>
                <b>{record.name}</b>

                <p className="admin-muted">
                  {record.issuer}
                  {record.date ? ` · ${record.date}` : ""}
                </p>

                <a
                  className="text-link"
                  href={record.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open PDF
                </a>

                <p className="admin-muted">
                  Status: {record.status || "published"}
                </p>
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  className="text-link"
                  onClick={() => edit(record)}
                >
                  Edit
                </button>

                <button
                  className="text-link"
                  onClick={() => remove(record)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
