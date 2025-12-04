// Cyber Quiz — questions + logic //
const QUESTIONS = [
  {
    id: "phish1",
    title: "Phishing or Legit?",
    text: `You get an email saying "Your account will be locked — click here to verify" with a link. The email address looks odd (support@accounts-secure.com).`,
    choices: [
      {id: "a", text: "Phishing — do not click", correct: true, explain: "If it looks like a scare tactic + weird domain. Report and delete."},
      {id: "b", text: "Legit — click and verify", correct: false, explain: "If unsure, visit the real site directly rather than clicking links."}
    ]
  },

  {
    id: "pw1",
    title: "Password Strength",
    text: `Which password is stronger?`,
    choices: [
      {id: "a", text: "P@ssw0rd123", correct: false, explain: "Common pattern; predictable. Use longer and unrelated words."},
      {id: "b", text: "fork-correct-horse-17!", correct: true, explain: "Long passwords with words and punctuation is stronger and easier to remember."}
    ]
  },
  {
    id: "wifi1",
    title: "Wi-Fi Triage",
    text: `Caller: "My laptop says 'No internet' but it shows connected to Wi-Fi." First step?`,
    choices: [
      {id: "a", text: "Ask to reboot router", correct: true, explain: "Power-cycle router first — many issues resolve with a reboot."},
      {id: "b", text: "Factory reset router immediately", correct: false, explain: "Factory reset is too extreme without diagnostics."}
    ]
  },
  {
    id: "update1",
    title: "Software Updates",
    text: `Why are software updates important for security?`,
    choices: [
      {id: "a", text: "They fix bugs and patch vulnerabilities", correct: true, explain: "Regular updates close security holes attackers exploit."},
      {id: "b", text: "They just add features", correct: false, explain: "Features happen, but security patches are critical."}
    ]
  },
  {
    id: "usb1",
    title: "Removable Media",
    text: `Someone hands you a USB drive found in the office. What should you do?`,
    choices: [
      {id: "a", text: "Plug it into your main workstation to check", correct: false, explain: "Never plug unknown USBs into trusted devices. Use isolated scan or hand to security."},
      {id: "b", text: "Give it to security/IT for scanning in isolated environment", correct: true, explain: "Safe handling prevents malware spread."}
    ]
  }
];

const startBtn = document.getElementById("startBtn");
const reviewBtn = document.getElementById("reviewBtn");
const menu = document.getElementById("menu");
const quiz = document.getElementById("quiz");
const summary = document.getElementById("summary");
const qTitle = document.getElementById("qTitle");
const qText = document.getElementById("qText");
const answersDiv = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const quitBtn = document.getElementById("quitBtn");
const explainDiv = document.getElementById("explain");
const qProgress = document.getElementById("qProgress");
const nameInput = document.getElementById("nameInput");
const bestDiv = document.getElementById("best");
const scoreText = document.getElementById("scoreText");
const advice = document.getElementById("advice");
const retryBtn = document.getElementById("retryBtn");
const shareBtn = document.getElementById("shareBtn");

let currentIndex = 0;
let score = 0;
let answered = false;

function loadBest() {
  const best = JSON.parse(localStorage.getItem("cyber_quiz_best") || "null");
  if (best) {
    bestDiv.textContent = `Best: ${best.score}/ ${QUESTIONS.length} • ${best.name || "anon"} on ${new Date(best.time).toLocaleDateString()}`;
  } else bestDiv.textContent = "";
}

startBtn.addEventListener("click", () => {
  menu.classList.add("hidden");
  quiz.classList.remove("hidden");
  currentIndex = 0; score = 0;
  showQuestion();
});

reviewBtn.addEventListener("click", () => {
  // open review modal: show all questions + answers/explanations
  const review = QUESTIONS.map((q,i) => `${i+1}. ${q.title}\nQ: ${q.text}\nA: ${q.choices.map(c=>`${c.text} ${c.correct? '(correct)':''}`).join(' / ')}\nExplanation: ${q.choices.find(c=>c.correct).explain}`).join("\n\n");
  alert("Review Questions:\n\n" + review);
});

function showQuestion() {
  answered = false;
  nextBtn.disabled = true;
  explainDiv.textContent = "";
  const q = QUESTIONS[currentIndex];
  qTitle.textContent = `${currentIndex+1}. ${q.title}`;
  qText.textContent = q.text;
  qProgress.textContent = `Question ${currentIndex+1} / ${QUESTIONS.length}`;
  answersDiv.innerHTML = "";
  q.choices.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "answerBtn";
    btn.textContent = c.text;
    btn.addEventListener("click", () => pickAnswer(c, btn));
    answersDiv.appendChild(btn);
  });
}

function pickAnswer(choice, btn) {
  if (answered) return;
  answered = true;
  // highlight and show explanation
  const q = QUESTIONS[currentIndex];
  // style buttons
  Array.from(answersDiv.children).forEach(b => b.disabled = true);
  if (choice.correct) {
    score += 1;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    // mark correct one
    Array.from(answersDiv.children).forEach((b,i) => {
      const c = q.choices[i];
      if (c.correct) b.classList.add("correct");
    });
  }
  explainDiv.textContent = choice.explain || q.choices.find(c=>c.correct).explain;
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= QUESTIONS.length) finish();
  else showQuestion();
});

quitBtn.addEventListener("click", () => {
  if (!confirm("Quit quiz? Progress will be lost.")) return;
  quiz.classList.add("hidden");
  menu.classList.remove("hidden");
  explainDiv.textContent = "";
});

function finish() {
  quiz.classList.add("hidden");
  summary.classList.remove("hidden");
  scoreText.textContent = `${score} / ${QUESTIONS.length}`;
  const tips = [];
  if (score <= 2) tips.push("Focus on phishing recognition and password strength.");
  if (score === QUESTIONS.length) tips.push("Amazing — solid fundamentals.");
  advice.textContent = tips.join(" ");
  // save best
  const name = nameInput.value.trim() || "anon";
  const prev = JSON.parse(localStorage.getItem("cyber_quiz_best") || "null");
  const rec = {score, name, time: Date.now()};
  if (!prev || rec.score >= prev.score) {
    localStorage.setItem("cyber_quiz_best", JSON.stringify(rec));
    loadBest();
  }
}

retryBtn.addEventListener("click", () => {
  summary.classList.add("hidden");
  quiz.classList.remove("hidden");
  currentIndex = 0; score = 0;
  showQuestion();
});

shareBtn.addEventListener("click", () => {
  const url = location.href;
  navigator.clipboard?.writeText(url).then(()=>alert("Link copied — drop it on LinkedIn!"));
});

// init
menu.classList.remove("hidden");
quiz.classList.add("hidden");
summary.classList.add("hidden");