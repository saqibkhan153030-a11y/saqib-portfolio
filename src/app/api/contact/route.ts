
import { NextResponse } from "next/server";
import { z } from "zod";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase/client";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email().max(200),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(0).optional().default(""),
});

export async function POST(req: Request) {
  try {
    const parsed = schema.safeParse(await req.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your name, email, and message." },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ ok: true });
    }

    if (!firebaseConfigured || !db) {
      return NextResponse.json(
        { error: "Contact service is not configured yet." },
        { status: 503 }
      );
    }

    const { name, email, message } = parsed.data;

    // 1. Save the contact message in Firebase
    await addDoc(collection(db, "messages"), {
      name,
      email,
      message,
      website: "",
      createdAt: serverTimestamp(),
    });

    // 2. Send an email notification through Resend
    try {
      const apiKey = process.env.RESEND_API_KEY;
      const recipient = process.env.CONTACT_TO_EMAIL;

      if (!apiKey || !recipient) {
        throw new Error("Email environment variables are missing.");
      }

      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Saqib Portfolio <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: `New portfolio message from ${name}`,
          text: `You received a new message through your portfolio.

Name: ${name}
Email: ${email}

Message:
${message}`,
        }),
      });

      if (!emailResponse.ok) {
        const errorDetails = await emailResponse.text();
        console.error("Resend email error:", errorDetails);
      } else {
        console.log("Contact notification email sent.");
      }
    } catch (emailError) {
      console.error("Email notification failed:", emailError);
    }

    // Message is saved even if email notification fails
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Unable to send your message right now." },
      { status: 500 }
    );
  }
}
