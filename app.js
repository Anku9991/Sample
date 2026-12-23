const COURSES = [
  { tag: "Class 6–8", title: "Foundation Batch", desc: "Maths, Science, English aur Hindi ki strong neev — concept clarity par pura focus.", points: ["Daily homework check", "Weekly test", "Handwritten notes"], fee: "₹800", per: "/month (sample)" },
  { tag: "Class 9–10", title: "Board Target Batch", desc: "Board pattern par taiyaari — chapter tests, previous-year questions aur revision plan.", points: ["Chapter-wise tests", "PYQ practice", "Doubt class Sunday"], fee: "₹1,000", per: "/month (sample)" },
  { tag: "Class 11–12", title: "Science + Maths", desc: "Physics, Chemistry, Maths aur Biology — boards ke saath competitive base bhi.", points: ["NCERT + advanced practice", "Weekly test series", "Personal mentoring"], fee: "₹1,500", per: "/month (sample)" },
  { tag: "JEE / NEET", title: "Foundation (Class 9–10)", desc: "Olympiad aur JEE/NEET ki early taiyaari — advanced Maths aur Science concepts.", points: ["Advanced problem solving", "Olympiad practice", "Monthly rank test"], fee: "₹1,200", per: "/month (sample)" },
];

const BATCHES = [
  ["Class 6–8 Foundation", "Mon – Sat", "4:00 – 6:00 PM"],
  ["Class 9–10 Board Target", "Mon – Sat", "6:00 – 8:00 PM"],
  ["Class 11–12 Science", "Mon – Sat", "7:00 – 9:00 AM"],
  ["JEE / NEET Foundation", "Tue, Thu, Sat, Sun", "5:00 – 7:00 PM"],
  ["Sunday Test + Doubt", "Sunday", "10:00 AM – 1:00 PM"],
];

const NOTICES = [
  ["Admissions open — Session 2026–27", "Sabhi batches me limited seats. Free demo class ke liye enquiry form bharein."],
  ["Sunday weekly test", "Har Sunday 10 baje weekly test hoga. Copy aur pen saath laayein."],
  ["Demo class free hai", "Admission se pehle 2 din free demo class attend kar sakte hain."],
];

document.getElementById("courseCards").innerHTML = COURSES.map(c => `
  <article class="card">
    <span class="tag">${c.tag}</span>
    <h3>${c.title}</h3>
    <p>${c.desc}</p>
    <ul>${c.points.map(p => `<li>${p}</li>`).join("")}</ul>
    <div class="fee">${c.fee} <span>${c.per}</span></div>
  </article>`).join("");

document.getElementById("batchRows").innerHTML =
  BATCHES.map(b => `<tr><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td></tr>`).join("");

document.getElementById("noticeList").innerHTML =
  NOTICES.map(n => `<li><strong>${n[0]}</strong><span>${n[1]}</span></li>`).join("");

// Admission enquiry -> WhatsApp (demo: no server storage)
document.getElementById("enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = [
    "Namaste, admission enquiry (Sample Coaching demo):",
    `Student: ${f.get("student")}`,
    `Class: ${f.get("className")}`,
    `Parent Mobile: ${f.get("mobile")}`,
    f.get("message") ? `Message: ${f.get("message")}` : "",
  ].filter(Boolean).join("\n");
  document.getElementById("formNote").textContent = "WhatsApp khul raha hai — wahan Send dabaa dein.";
  window.open(`https://wa.me/917307852235?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

// PWA install prompt
let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => { installBtn.hidden = true; });

// Offline indicator
const offlineNote = document.getElementById("offlineNote");
const setOffline = () => { offlineNote.hidden = navigator.onLine; };
window.addEventListener("online", setOffline);
window.addEventListener("offline", setOffline);
setOffline();

// Service worker (offline support)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
