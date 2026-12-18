// Menu lateral e troca de abas
const drawer = document.getElementById("sidebar-drawer");
const backdrop = document.getElementById("drawer-backdrop");
const statusPill = document.getElementById("status-pill");

function openDrawer() {
  drawer.classList.remove("-translate-x-full");
  backdrop.classList.remove("hidden");
}

function closeDrawer() {
  drawer.classList.add("-translate-x-full");
  backdrop.classList.add("hidden");
}

document.getElementById("menu-btn").addEventListener("click", openDrawer);
document.getElementById("close-menu-btn").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.add("hidden"));
    document.getElementById(`tab-${target}`).classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.className = "nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-left text-slate-600 hover:bg-slate-50";
    });
    btn.className = "nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-left bg-blue-50 text-[#0071e3]";
    statusPill.textContent = btn.textContent.trim();
    closeDrawer();
  });
});

// Teste de câmera (getUserMedia)
const camVideo = document.getElementById("cam-video");
const camStatus = document.getElementById("cam-status");
const camPlaceholder = document.getElementById("cam-placeholder");
let camStream = null;
let facingMode = "environment";

function stopCamera() {
  if (camStream) {
    camStream.getTracks().forEach((track) => track.stop());
    camStream = null;
  }
  camVideo.srcObject = null;
  camPlaceholder.classList.remove("hidden");
}

async function startCamera() {
  stopCamera();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    camStatus.textContent = "getUserMedia indisponível neste navegador.";
    return;
  }
  try {
    camStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode },
      audio: false
    });
    camVideo.srcObject = camStream;
    camPlaceholder.classList.add("hidden");
    camStatus.textContent = `Ativa (${facingMode === "environment" ? "traseira" : "frontal"}).`;
  } catch (err) {
    camStatus.textContent = `Falha ao abrir câmera: ${err.message}`;
  }
}

document.getElementById("cam-start").addEventListener("click", startCamera);
document.getElementById("cam-stop").addEventListener("click", () => {
  stopCamera();
  camStatus.textContent = "Câmera desligada.";
});
document.getElementById("cam-switch").addEventListener("click", () => {
  facingMode = facingMode === "environment" ? "user" : "environment";
  startCamera();
});

// Captura de tela (getDisplayMedia)
const screenVideo = document.getElementById("screen-video");
let screenStream = null;

document.getElementById("screen-start").addEventListener("click", async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    alert("Captura de tela não suportada neste navegador.");
    return;
  }
  try {
    if (screenStream) {
      screenStream.getTracks().forEach((track) => track.stop());
    }
    screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    screenVideo.srcObject = screenStream;
  } catch (_) {}
});

document.getElementById("screen-stop").addEventListener("click", () => {
  if (screenStream) {
    screenStream.getTracks().forEach((track) => track.stop());
    screenStream = null;
  }
  screenVideo.srcObject = null;
});

// Teste de frequência de áudio (Web Audio API)
let audioCtx = null;
function playTone(hz) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx) audioCtx = new AudioContextClass();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.frequency.value = hz;
  gain.gain.setValueAtTime(0.16, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.9);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.9);
}

document.querySelectorAll(".freq-btn").forEach((btn) => {
  btn.addEventListener("click", () => playTone(Number(btn.dataset.freq)));
});

// Guia de botões por modelo
const STEPS = {
  modern: [
    "Conecte o aparelho ao computador com cabo USB.",
    "Aperte e solte rápido o botão Aumentar Volume.",
    "Aperte e solte rápido o botão Diminuir Volume.",
    "Segure o botão Lateral até aparecer a tela de recuperação."
  ],
  iphone7: [
    "Conecte o iPhone 7 ou 7 Plus ao computador via USB.",
    "Segure juntos o botão Lateral e o Diminuir Volume.",
    "Solte apenas quando a tela de recuperação surgir."
  ],
  legacy: [
    "Conecte o aparelho ao computador via USB.",
    "Segure juntos o botão Superior/Lateral e o botão Início (Home).",
    "Solte quando a tela de recuperação aparecer."
  ]
};

const stepsList = document.getElementById("model-steps");
function renderSteps(key) {
  stepsList.innerHTML = STEPS[key].map((item) => `<li>${item}</li>`).join("");
}
renderSteps("modern");

document.querySelectorAll(".model-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".model-btn").forEach((b) => {
      b.className = "model-btn px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700";
    });
    btn.className = "model-btn px-4 py-2 rounded-xl text-xs font-semibold bg-[#0071e3] text-white";
    renderSteps(btn.dataset.model);
  });
});

// Leitura USB (WebUSB)
const usbBtn = document.getElementById("usb-request");
const usbCard = document.getElementById("usb-card");
const usbDot = document.getElementById("usb-dot");
const usbText = document.getElementById("usb-text");
let activeUsb = null;

function renderUsb(dev) {
  activeUsb = dev || null;
  if (!dev) {
    if (usbDot) usbDot.className = "w-2 h-2 rounded-full bg-slate-400";
    if (usbText) usbText.textContent = "USB Off";
    if (usbCard) usbCard.textContent = "Nenhum dispositivo USB autorizado no momento.";
    return;
  }
  const vid = "0x" + dev.vendorId.toString(16).toUpperCase().padStart(4, "0");
  const pid = "0x" + dev.productId.toString(16).toUpperCase().padStart(4, "0");
  if (usbDot) usbDot.className = "w-2 h-2 rounded-full bg-emerald-500";
  if (usbText) usbText.textContent = "USB Ativo";
  if (usbCard) {
    usbCard.textContent = `Produto: ${dev.productName || "Dispositivo USB"} | VID: ${vid} | PID: ${pid} | Serial: ${dev.serialNumber || "N/A"}`;
  }
}

if (usbBtn) {
  usbBtn.addEventListener("click", async () => {
    if (!("usb" in navigator)) {
      if (usbCard) usbCard.textContent = "WebUSB não suportado neste navegador.";
      return;
    }
    try {
      const dev = await navigator.usb.requestDevice({ filters: [] });
      renderUsb(dev);
    } catch (_) {}
  });
}

if ("usb" in navigator) {
  navigator.usb.addEventListener("disconnect", (e) => {
    if (activeUsb === e.device) renderUsb(null);
  });
}

// Console local
const consoleOut = document.getElementById("console-out");
const consoleIn = document.getElementById("console-in");

function writeLog(text, colorClass = "text-slate-200") {
  const line = document.createElement("div");
  line.className = colorClass;
  line.textContent = text;
  consoleOut.appendChild(line);
  consoleOut.scrollTop = consoleOut.scrollHeight;
}

document.getElementById("console-clear").addEventListener("click", () => {
  consoleOut.innerHTML = "";
});

document.getElementById("console-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = consoleIn.value.trim();
  consoleIn.value = "";
  if (!raw) return;

  writeLog(`> ${raw}`, "text-sky-400");
  const [cmd, arg] = raw.toLowerCase().split(/\s+/);

  if (cmd === "help") {
    writeLog("Comandos disponíveis: help, cam, usb, som [hz], clear");
  } else if (cmd === "cam") {
    startCamera();
    writeLog("Abrindo câmera...", "text-emerald-300");
  } else if (cmd === "usb") {
    writeLog(
      activeUsb
        ? `USB autorizado: ${activeUsb.productName || "USB"} (VID 0x${activeUsb.vendorId.toString(16).toUpperCase()})`
        : "Nenhum USB autorizado na sessão.",
      "text-emerald-300"
    );
  } else if (cmd === "som") {
    const hz = Number(arg) || 440;
    playTone(hz);
    writeLog(`Tocando ${hz} Hz...`, "text-emerald-300");
  } else if (cmd === "clear") {
    consoleOut.innerHTML = "";
  } else {
    writeLog("Comando desconhecido. Digite 'help'.", "text-rose-400");
  }
});

writeLog("Console pronto. Digite 'help'.", "text-sky-400");
