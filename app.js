// ==========================================
// 1. Navigasi Tab
// ==========================================
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function switchTab(tabName) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// ==========================================
// 2. Projek 1: Kuis Interaktif TIK
// ==========================================
const QUIZ_QUESTIONS = [
  {
    q: "Protokol apa yang menerjemahkan nama domain (seperti github.com) menjadi alamat IP?",
    options: ["HTTP", "DNS", "FTP", "SMTP"],
    answer: 1,
    explain: "DNS (Domain Name System) bertugas menerjemahkan nama domain ke alamat IP."
  },
  {
    q: "Bilangan desimal 10 jika dikonversi ke sistem biner adalah...",
    options: ["1010", "1100", "1001", "1110"],
    answer: 0,
    explain: "10 = (1×8) + (0×4) + (1×2) + (0×1) = 1010 dalam biner."
  },
  {
    q: "Apa fungsi utama HTTPS dibandingkan HTTP biasa?",
    options: [
      "Mempercepat koneksi Wi-Fi",
      "Menambah kapasitas penyimpanan server",
      "Mengenkripsi komunikasi data antara browser dan server",
      "Menghapus virus di komputer pengguna"
    ],
    answer: 2,
    explain: "HTTPS menggunakan enkripsi TLS/SSL agar data tidak mudah disadap."
  },
  {
    q: "Perangkat keras yang menyimpan data sementara saat program sedang berjalan adalah...",
    options: ["SSD", "RAM", "Flashdisk", "Harddisk"],
    answer: 1,
    explain: "RAM (Random Access Memory) bersifat volatil dan menyimpan data program yang aktif."
  }
];

let quizScore = 0;
let answeredCount = 0;

function renderQuiz() {
  quizScore = 0;
  answeredCount = 0;
  updateScoreBadge();

  const container = document.getElementById("quiz-container");
  container.innerHTML = "";

  QUIZ_QUESTIONS.forEach((item, qIdx) => {
    const wrapper = document.createElement("div");
    wrapper.className = "quiz-item";

    const title = document.createElement("p");
    title.innerHTML = `<strong>${qIdx + 1}. ${item.q}</strong>`;
    wrapper.appendChild(title);

    const optionsDiv = document.createElement("div");
    optionsDiv.className = "quiz-options";

    const feedback = document.createElement("p");
    feedback.className = "small muted hidden";

    item.options.forEach((optText, oIdx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        if (wrapper.dataset.answered === "true") return;
        wrapper.dataset.answered = "true";
        answeredCount += 1;

        const allBtns = optionsDiv.querySelectorAll(".quiz-opt");
        allBtns.forEach((b) => (b.disabled = true));

        if (oIdx === item.answer) {
          btn.classList.add("correct");
          quizScore += 1;
          feedback.textContent = `Benar! ${item.explain}`;
        } else {
          btn.classList.add("wrong");
          allBtns[item.answer].classList.add("correct");
          feedback.textContent = `Kurang tepat. ${item.explain}`;
        }

        feedback.classList.remove("hidden");
        updateScoreBadge();
      });
      optionsDiv.appendChild(btn);
    });

    wrapper.appendChild(optionsDiv);
    wrapper.appendChild(feedback);
    container.appendChild(wrapper);
  });
}

function updateScoreBadge() {
  document.getElementById("quiz-score").textContent =
    `Skor: ${quizScore} / ${QUIZ_QUESTIONS.length} (Dijawab: ${answeredCount})`;
}

document.getElementById("btn-reset-quiz").addEventListener("click", renderQuiz);
renderQuiz();

// ==========================================
// 3. Projek 2: Konverter Sistem Bilangan
// ==========================================
const convInput = document.getElementById("conv-input");
const convBase = document.getElementById("conv-base");
const convError = document.getElementById("conv-error");

function updateConverter() {
  const raw = convInput.value.trim();
  const base = parseInt(convBase.value, 10);

  if (!raw) {
    convError.textContent = "Masukkan angka terlebih dahulu.";
    convError.classList.remove("hidden");
    return;
  }

  const validators = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9a-fA-F]+$/
  };

  if (!validators[base].test(raw)) {
    convError.textContent = `Input "${raw}" tidak valid untuk basis ${base}.`;
    convError.classList.remove("hidden");
    return;
  }

  convError.classList.add("hidden");
  const dec = parseInt(raw, base);

  document.getElementById("res-dec").textContent = dec.toString(10);
  document.getElementById("res-bin").textContent = dec.toString(2);
  document.getElementById("res-oct").textContent = dec.toString(8);
  document.getElementById("res-hex").textContent = dec.toString(16).toUpperCase();

  // Langkah pembagian berulang Desimal -> Biner
  if (dec === 0) {
    document.getElementById("conv-steps").textContent = "0 dalam desimal = 0 dalam biner.";
    return;
  }

  let n = dec;
  const lines = [];
  while (n > 0) {
    const rem = n % 2;
    const next = Math.floor(n / 2);
    lines.push(`${n} ÷ 2 = ${next} (sisa ${rem})`);
    n = next;
  }
  lines.push(`Baca sisa dari bawah ke atas => ${dec.toString(2)}`);
  document.getElementById("conv-steps").textContent = lines.join("\n");
}

convInput.addEventListener("input", updateConverter);
convBase.addEventListener("change", updateConverter);
updateConverter();

// ==========================================
// 4. Projek 3: Asisten Belajar TIK (Gemini Interactions API)
// ==========================================
const GEMINI_MODEL = "gemini-4-hydrogen";
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/interactions";
const SYSTEM_INSTRUCTION =
  "Kamu adalah Tutor TIK (Teknologi Informasi dan Komunikasi) yang ramah dan jelas untuk pelajar Indonesia. " +
  "Jawablah dalam bahasa Indonesia yang mudah dipahami, berikan contoh konkret jika perlu, dan tetap ringkas.";

let apiKey = sessionStorage.getItem("gemini_api_key") || "";
let previousInteractionId = null;

const apiKeyInput = document.getElementById("gemini-api-key");
const apiKeyStatus = document.getElementById("api-key-status");
const chatLog = document.getElementById("chat-log");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("btn-send-chat");

if (apiKey) {
  apiKeyInput.value = apiKey;
  apiKeyStatus.textContent = "API key tersimpan untuk sesi ini. Siap digunakan!";
}

document.getElementById("btn-save-key").addEventListener("click", () => {
  apiKey = apiKeyInput.value.trim();
  if (apiKey) {
    sessionStorage.setItem("gemini_api_key", apiKey);
    apiKeyStatus.textContent = "API key tersimpan untuk sesi ini. Siap digunakan!";
  } else {
    sessionStorage.removeItem("gemini_api_key");
    apiKeyStatus.textContent = "API key dihapus. Masukkan API key untuk mengaktifkan AI.";
  }
});

document.getElementById("btn-clear-chat").addEventListener("click", () => {
  previousInteractionId = null;
  chatLog.innerHTML = `
    <div class="msg msg-bot">
      <strong>Tutor TIK Gemini:</strong> Percakapan direset. Silakan ajukan pertanyaan TIK baru!
    </div>
  `;
});

function appendMessage(role, text) {
  const div = document.createElement("div");
  div.className = role === "user" ? "msg msg-user" : "msg msg-bot";
  const label = role === "user" ? "Kamu" : "Tutor TIK Gemini";
  div.innerHTML = `<strong>${label}:</strong> `;
  div.appendChild(document.createTextNode(text));
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return div;
}

function extractInteractionText(interaction) {
  if (!interaction || !Array.isArray(interaction.steps)) return "";
  const chunks = [];
  for (const step of interaction.steps) {
    if (step.type === "model_output" && Array.isArray(step.content)) {
      for (const part of step.content) {
        if (part.type === "text" && part.text) {
          chunks.push(part.text);
        }
      }
    }
  }
  return chunks.join("\n").trim();
}

async function sendToGemini(promptText) {
  if (!apiKey) {
    appendMessage(
      "bot",
      "Masukkan Gemini API Key terlebih dahulu di kolom atas (bisa dibuat di Google AI Studio) untuk memakai fitur ini."
    );
    return;
  }

  appendMessage("user", promptText);
  const loadingEl = appendMessage("bot", "Sedang berpikir...");
  sendBtn.disabled = true;

  try {
    const body = {
      model: GEMINI_MODEL,
      input: promptText,
      system_instruction: SYSTEM_INSTRUCTION
    };
    if (previousInteractionId) {
      body.previous_interaction_id = previousInteractionId;
    }

    const res = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    if (!res.ok) {
      const errMsg = data?.error?.message || `HTTP ${res.status}`;
      throw new Error(errMsg);
    }

    previousInteractionId = data.id || previousInteractionId;
    const reply = extractInteractionText(data) || "(Tidak ada teks respons dari model.)";
    loadingEl.innerHTML = "<strong>Tutor TIK Gemini:</strong> ";
    loadingEl.appendChild(document.createTextNode(reply));
  } catch (err) {
    loadingEl.innerHTML = "<strong>Tutor TIK Gemini:</strong> ";
    loadingEl.appendChild(document.createTextNode(`Gagal memanggil Gemini API: ${err.message}`));
  } finally {
    sendBtn.disabled = false;
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = "";
  sendToGemini(text);
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    sendToGemini(chip.dataset.prompt);
  });
});

document.querySelectorAll(".ask-ai-topic").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchTab("gemini");
    sendToGemini(btn.dataset.topic);
  });
});
