# Sample Coaching Academy — PWA Demo

Coaching web app (PWA) demo by **PihNexa Technologies**. Installable on phone,
works offline, admission enquiry seedha WhatsApp par.

## Kya hai isme
- Courses (Class 6–12, JEE/NEET Foundation) with sample fees
- Batch timings, notice board
- Admission enquiry form → WhatsApp (73078 52235)
- PWA: `manifest.webmanifest` + service worker (`sw.js`) + Install button
- Plain HTML/CSS/JS — koi build step nahi, Firebase Hosting par seedha deploy

## Firebase par live karna (ek baar ka setup)
Firebase deploy ke liye Ankush ke Google account se login chahiye — ye ek
baar ka kaam hai, uske baad GitHub push = auto live (Vercel jaisa).

1. https://console.firebase.google.com → **Add project** → naam
   `sample-coaching-pwa` (ya jo naam mile) → project banao.
   Left menu → **Hosting** → Get started.
2. Apne computer par terminal me:
   ```
   npm install -g firebase-tools
   firebase login
   git clone https://github.com/Anku9991/Sample.git
   cd Sample
   firebase init hosting:github
   ```
   - Repo: `Anku9991/Sample` select karo
   - "Set up workflow to run a build script?" → **No** (build nahi hai)
   - "Set up automatic deployment to your site's live channel when a PR is merged?" → **Yes**
   - Branch: `main`
   Ye command GitHub me service-account secret bana degi aur
   `.github/workflows/firebase-hosting.yml` ko sahi projectId se update kar degi.
3. Pehli baar turant live karne ke liye usi folder me:
   ```
   firebase deploy --only hosting
   ```
   Live link milega: `https://<project-id>.web.app`
   (jaise `https://sample-coaching-pwa.web.app` agar wahi naam mila).

Uske baad jab bhi GitHub `main` branch par push hoga, GitHub Actions
khud Firebase par deploy kar dega — live link wahi rahega.

## Local test
```
npx serve .
```
ya koi bhi static server. PWA install/offline ke liye HTTPS ya localhost chahiye.
