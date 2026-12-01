"use client";
import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
type Field = { key: string; label: string; placeholder?: string };
export function RecordManager({collectionName,title,fields}:{collectionName:string;title:string;fields:Field[]}) {
  const [records,setRecords]=useState<Record<string,unknown>[]>([]);
  const [values,setValues]=useState<Record<string,string>>({});
  const [message,setMessage]=useState("");
  async function load(){if(!db)return;const snap=await getDocs(collection(db,collectionName));setRecords(snap.docs.map(d=>({id:d.id,...d.data()})));}
  useEffect(()=>{load().catch(()=>setMessage("Could not load records. Check Firebase setup."));},[collectionName]);
  async function submit(e:React.FormEvent){e.preventDefault();if(!db)return;try{await addDoc(collection(db,collectionName),{...values,createdAt:serverTimestamp(),updatedAt:serverTimestamp()});setValues({});setMessage("Saved successfully.");await load();}catch(err){setMessage(err instanceof Error?err.message:"Save failed.");}}
  async function remove(id:string){if(!db||!confirm("Delete this record?"))return;try{await deleteDoc(doc(db,collectionName,id));await load();setMessage("Record deleted.");}catch{setMessage("Delete failed. Check admin permissions.");}}
  return <><div className="section-kicker">CONTENT / {collectionName.toUpperCase()}</div><h1>{title}</h1><div className="admin-card"><h3>Add entry</h3><form className="admin-form" onSubmit={submit}>{fields.map(f=><label key={f.key}>{f.label}<input required value={values[f.key]||""} placeholder={f.placeholder} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/></label>)}<button className="button button-primary">Save entry</button></form>{message&&<p className="admin-muted">{message}</p>}</div><div className="admin-card"><h3>Saved entries ({records.length})</h3>{records.length===0?<p className="admin-muted">No entries yet.</p>:records.map(r=><div key={String(r.id)} style={{display:"flex",justifyContent:"space-between",gap:18,padding:"13px 0",borderBottom:"1px solid var(--line)"}}><div><b>{String(r[fields[0]?.key]||"Untitled")}</b><p className="admin-muted">{fields.slice(1,3).map(f=>String(r[f.key]||"")).filter(Boolean).join(" · ")}</p></div><button className="text-link" onClick={()=>remove(String(r.id))}>Delete</button></div>)}</div></>;
}
