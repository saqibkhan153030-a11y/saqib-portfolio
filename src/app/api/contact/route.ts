import { NextResponse } from "next/server";
import { z } from "zod";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase/client";
const schema=z.object({name:z.string().trim().min(2).max(100),email:z.string().email().max(200),message:z.string().trim().min(10).max(4000),website:z.string().max(0).optional().default("")});
export async function POST(req:Request){try{const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Please check your name, email, and message."},{status:400});if(parsed.data.website)return NextResponse.json({ok:true});if(!firebaseConfigured||!db)return NextResponse.json({error:"Contact service is not configured yet. Please email me directly."},{status:503});await addDoc(collection(db,"messages"),{name:parsed.data.name,email:parsed.data.email,message:parsed.data.message,website:"",createdAt:serverTimestamp()});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Unable to send your message right now."},{status:500});}}
