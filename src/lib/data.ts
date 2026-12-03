import { adminDb } from "@/lib/firebase/admin";
import type { Project, Profile, Skill, Certificate } from "@/types";
export const starterProjects: Project[] = [
 // === My websites ===
 // When a project's website is ready, paste its link into that project's liveUrl.
 // Clicking the project on the portfolio will then open that website.
 {title:"Saqib Cafe",slug:"saqib-cafe",shortDescription:"A café website project I worked on.",description:"Saqib Cafe is a website project I worked on. A link to the live website will be added here soon.",category:"Web Development",technologies:[],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:false,status:"published"},
 {title:"GameBeat",slug:"gamebeat",shortDescription:"A website project I worked on.",description:"GameBeat is a website project I worked on. A link to the live website will be added here soon.",category:"Web Development",technologies:[],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:false,status:"published"},
 {title:"Rock Scissor Game",slug:"rock-scissor-game",shortDescription:"A rock-scissor game project I worked on.",description:"Rock Scissor Game is a game project I worked on. A link to the live version will be added here soon.",category:"Web Development",technologies:[],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:false,status:"published"},
 {title:"Borrowly",slug:"borrowly",shortDescription:"A Flutter concept for borrowing and lending useful items locally.",description:"A mobile application concept focused on making temporary access to useful items easier. Replace this draft with your verified project overview.",category:"Mobile Applications",technologies:["Flutter","Dart"],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:true,status:"published",features:["Item discovery","Borrowing flow","Return and rating flow"]},
 {title:"WA Assist",slug:"wa-assist",shortDescription:"An AI-powered WhatsApp business assistant concept.",description:"A project exploring how businesses can manage customer conversations with AI assistance. Add verified implementation details, integrations and screenshots.",category:"Web Development",technologies:["Next.js","TypeScript","MongoDB","Twilio"],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:true,status:"published"},
 {title:"Customer Churn Prediction",slug:"customer-churn-prediction",shortDescription:"A machine-learning project focused on predicting customer churn.",description:"Add the dataset, preprocessing, model selection, evaluation metrics and your actual results here.",category:"AI / Machine Learning",technologies:["Python","Pandas","NumPy","Scikit-learn"],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:false,status:"published"},
 {title:"Java DSA Collection",slug:"java-dsa-collection",shortDescription:"A growing collection of data structures and algorithm implementations.",description:"Document the topics, complexity analysis and examples that are actually included in your repository.",category:"Java & DSA",technologies:["Java","Data Structures","Algorithms"],thumbnail:"",screenshots:[],githubUrl:"",liveUrl:"",featured:false,status:"published"}
];
export async function getPublishedProjects(): Promise<Project[]> {
 try { const snap=await adminDb().collection("projects").where("status","==","published").orderBy("updatedAt","desc").limit(50).get(); return snap.docs.map(d=>({id:d.id,...d.data()} as Project)); }
 catch { return starterProjects; }
}

// TODO: replace the linkedin value below with your own LinkedIn profile link.
export const starterProfile: Profile = {
  name: "Muhammad Saqib Khan",
  headline: "Computer Science Student | Software Developer | AI Enthusiast",
  intro: "A Computer Science student and aspiring software developer interested in building thoughtful products across web, mobile, and AI.",
  about: "I’m pursuing Computer Science at COMSATS University Islamabad, Abbottabad Campus. My journey is driven by curiosity about how software works and how useful ideas become real products.",
  email: "saqibkhan153030@gmail.com",
  github: "https://github.com/saqibkhan153030-a11y",
  linkedin: "https://linkedin.com/",
  resumeUrl: "",
  location: "Abbottabad, Pakistan",
  cgpa: 3.65,
};
export const starterSkills: Skill[] = [
 {name:"Java",category:"Programming Languages"},{name:"Python",category:"Programming Languages"},{name:"JavaScript",category:"Programming Languages"},{name:"TypeScript",category:"Programming Languages"},{name:"Dart",category:"Programming Languages"},
 {name:"React",category:"Frontend Development"},{name:"Next.js",category:"Frontend Development"},{name:"HTML",category:"Frontend Development"},{name:"CSS",category:"Frontend Development"},{name:"Tailwind CSS",category:"Frontend Development"},
 {name:"Flutter",category:"Mobile Development"},{name:"Node.js",category:"Backend Development"},{name:"REST APIs",category:"Backend Development"},{name:"MongoDB",category:"Backend Development"},
 {name:"NumPy",category:"AI & Machine Learning"},{name:"Pandas",category:"AI & Machine Learning"},{name:"Scikit-learn",category:"AI & Machine Learning"},{name:"Git",category:"Tools"},{name:"GitHub",category:"Tools"},{name:"VS Code",category:"Tools"},{name:"Postman",category:"Tools"}
];
export async function getPublicProfile(): Promise<Profile> {
 try { const snap=await adminDb().collection("profile").doc("main").get(); const found=snap.data(); return found ? ({...starterProfile,...found} as Profile) : starterProfile; } catch { return starterProfile; }
}
export async function getPublicSkills(): Promise<Skill[]> {
 try { const snap=await adminDb().collection("skills").get(); return snap.empty ? starterSkills : snap.docs.map(d=>({id:d.id,...d.data()} as Skill)); } catch { return starterSkills; }
}

export const starterCertificates: Certificate[] = [
  {
    name: "Frontend Developer Intern — Experience Letter",
    issuer: "Alright Tech (SMC-Private) Limited",
    date: "Two-month internship",
    fileUrl: "/certificates/alright-tech-experience-letter.pdf",
    status: "published",
  },
];

export async function getPublishedCertificates(): Promise<Certificate[]> {
  try {
    const snap = await adminDb().collection("certifications").where("status", "==", "published").get();
    const uploaded = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Certificate));
    return [...starterCertificates, ...uploaded.filter((item) => item.fileUrl !== starterCertificates[0].fileUrl)];
  } catch {
    return starterCertificates;
  }
}

export type EducationRecord = {
  id: string;
  degree: string;
  institution: string;
  timeline: string;
  details: string;
};

export async function getPublishedEducation(): Promise<EducationRecord[]> {
  try {
    const snap = await adminDb().collection("education").get();

    return snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    } as EducationRecord));
  } catch {
    return [];
  }
}
export type ExperienceRecord = {
  id: string;
 title: string;
  organization: string;
  timeline: string;
  description: string;
};

export async function getPublishedExperience(): Promise<ExperienceRecord[]> {
  try {
    const snap = await adminDb().collection("experience").get();

    return snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    } as ExperienceRecord));
  } catch {
    return [];
  }
}