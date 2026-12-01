# Saqib Khan — Developer Portfolio

A premium, responsive Next.js portfolio starter with Firebase Firestore, Authentication, Storage, and a protected admin area.

## Stack
- Next.js 16 App Router + TypeScript
- Tailwind CSS 4, Framer Motion, Lucide React
- Firebase Auth, Firestore, Storage; Firebase Admin for server session verification
- Vercel deployment

## 1. Run locally
1. Install Node.js 20.9+.
2. In this folder run `npm install` then `npm run dev`.
3. Copy `.env.example` to `.env.local` and fill in Firebase web config values.
4. Open http://localhost:3000.

The public site gracefully uses clearly-labelled local starter content until Firebase is configured. Replace the draft copy and project details before publishing.

## 2. Firebase setup
1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web App and copy its config into the `NEXT_PUBLIC_FIREBASE_*` variables.
3. Enable Authentication → Sign-in method → Email/Password.
4. Create Firestore Database and enable Storage.
5. Install Firebase CLI: `npm i -g firebase-tools`; sign in with `firebase login`.
6. From this folder run `firebase use --add`, select your project, then `firebase deploy --only firestore:rules,storage`.
7. Create the first admin user manually in Firebase Authentication (there is intentionally no public registration page).
8. Grant the `admin: true` custom claim using a trusted one-time Admin SDK script or Cloud Function. Never put a service-account key in browser code. Example Node script is in `scripts/set-admin.mjs`.
9. Set server-only `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY` and `ADMIN_EMAIL_ALLOWLIST` in `.env.local` / Vercel. The email allowlist is an additional login gate; Firestore/Storage rules still require the custom claim.

## 3. Admin
Visit `/admin/login`. Sign in using the admin account. The admin page currently includes project create/edit/delete/publish and profile/skills collection utilities. Firestore rules enforce administrator writes. Do not treat a hidden UI as authorization.

## 4. Add content
- Update profile, socials, email, resume URL, and education in the admin panel / Firestore.
- Project drafts are private; publish a project to show it on the public portfolio.
- Upload images to Firebase Storage and use their download URLs in project records.
- Keep project facts honest: add real screenshots, links, features, challenges, and learnings.

## 5. Deploy
1. Push this folder to a new GitHub repository.
2. Import the repository in https://vercel.com/.
3. Add all environment variables from `.env.example` in Vercel (server-only values must not use the `NEXT_PUBLIC_` prefix).
4. Deploy. Add your production domain to Firebase Authentication → Settings → Authorized domains.
5. Re-run `firebase deploy --only firestore:rules,storage` after rules changes.

## Verification checklist
Run `npm run typecheck`, `npm run lint`, and `npm run build`. Test admin login, unauthorized access, draft visibility, publish/unpublish, image upload, contact submission, and mobile layout against your own Firebase project. Firebase-dependent flows cannot be fully verified until real project credentials and an admin custom claim are configured.
