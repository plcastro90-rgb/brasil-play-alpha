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
    const targetPanel = document.getElementById(`tab-${target}`);
    if (targetPanel) targetPanel.classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.className = "nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-left text-slate-600 hover:bg-slate-50";
    });
    btn.className = "nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-left bg-blue-50 text-[#0071e3]";
    statusPill.textContent = btn.textContent.trim();
    if (target === "sensors") refreshSystemInfo();
    if (target === "camera") refreshCameras(true);
    closeDrawer();
  });
});

// Teste de câmera (getUserMedia + enumerateDevices para câmera USB / externa)
const camVideo = document.getElementById("cam-video");
const camStatus = document.getElementById("cam-status");
const camPlaceholder = document.getElementById("cam-placeholder");
const camSelect = document.getElementById("cam-select");
let camStream = null;
let facingMode = "environment";
let videoDevices = [];

function stopCamera() {
  if (camStream) {
    camStream.getTracks().forEach((track) => track.stop());
    camStream = null;
  }
  camVideo.srcObject = null;
  camPlaceholder.classList.remove("hidden");
}

async function refreshCameras(preserveSelection = true) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
    camStatus.textContent = "enumerateDevices indisponível neste navegador.";
    return [];
  }
  const prevId = preserveSelection && camSelect ? camSelect.value : "";
  const devices = await navigator.mediaDevices.enumerateDevices();
  videoDevices = devices.filter((d) => d.kind === "videoinput");

  if (camSelect) {
    camSelect.innerHTML = "";
    if (videoDevices.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Câmera padrão / USB";
      camSelect.appendChild(opt);
    } else {
      videoDevices.forEach((dev, idx) => {
        const opt = document.createElement("option");
        opt.value = dev.deviceId;
        opt.textContent = dev.label || `Câmera ${idx + 1} (${dev.deviceId.slice(0, 8)}...)`;
        camSelect.appendChild(opt);
      });
      if (prevId && videoDevices.some((d) => d.deviceId === prevId)) {
        camSelect.value = prevId;
      } else {
        const external = videoDevices.find((d) =>
          /usb|external|webcam|capture|cam link|hdmi|uvc/i.test(d.label || "")
        );
        if (external) camSelect.value = external.deviceId;
      }
    }
  }
  return videoDevices;
}

async function startCamera(deviceIdOverride = null) {
  stopCamera();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    camStatus.textContent = "getUserMedia indisponível neste navegador.";
    return;
  }

  const chosenId = deviceIdOverride || (camSelect ? camSelect.value : "");
  const videoConstraint = chosenId
    ? { deviceId: { exact: chosenId } }
    : { facingMode };

  try {
    camStream = await navigator.mediaDevices.getUserMedia({
      video: videoConstraint,
      audio: false
    });
    camVideo.srcObject = camStream;
    camPlaceholder.classList.add("hidden");

    const devs = await refreshCameras(true);
    const activeTrack = camStream.getVideoTracks()[0];
    const activeDeviceId = activeTrack?.getSettings()?.deviceId || chosenId;
    const matched = devs.find((d) => d.deviceId === activeDeviceId);
    const activeLabel = matched?.label || activeTrack?.label || (chosenId ? "Câmera selecionada" : facingMode);

    if (camSelect && activeDeviceId && devs.some((d) => d.deviceId === activeDeviceId)) {
      camSelect.value = activeDeviceId;
    }
    camStatus.textContent = `Ativa: ${activeLabel}`;
  } catch (err) {
    camStatus.textContent = `Falha ao abrir câmera: ${err.message}`;
  }
}

document.getElementById("cam-refresh").addEventListener("click", async () => {
  const devs = await refreshCameras(true);
  camStatus.textContent = `${devs.length} câmera(s) encontrada(s). Selecione e clique em Ligar.`;
});

camSelect.addEventListener("change", () => {
  if (camSelect.value) {
    startCamera(camSelect.value);
  }
});

document.getElementById("cam-start").addEventListener("click", () => startCamera());
document.getElementById("cam-stop").addEventListener("click", () => {
  stopCamera();
  camStatus.textContent = "Câmera desligada.";
});
document.getElementById("cam-switch").addEventListener("click", async () => {
  const devs = videoDevices.length ? videoDevices : await refreshCameras(true);
  if (devs.length > 1 && camSelect) {
    const idx = devs.findIndex((d) => d.deviceId === camSelect.value);
    const next = devs[(idx + 1) % devs.length];
    camSelect.value = next.deviceId;
    startCamera(next.deviceId);
    return;
  }
  if (camSelect) camSelect.value = "";
  facingMode = facingMode === "environment" ? "user" : "environment";
  startCamera();
});

if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
  navigator.mediaDevices.addEventListener("devicechange", () => refreshCameras(true));
}
refreshCameras(false);

// Captura de tela (getDisplayMedia)
const screenVideo = document.getElementById("screen-video");
const screenPlaceholder = document.getElementById("screen-placeholder");
const screenStatus = document.getElementById("screen-status");
let screenStream = null;

function stopScreen() {
  if (screenStream) {
    screenStream.getTracks().forEach((track) => track.stop());
    screenStream = null;
  }
  screenVideo.srcObject = null;
  screenPlaceholder.classList.remove("hidden");
}

document.getElementById("screen-start").addEventListener("click", async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    screenStatus.textContent = "getDisplayMedia não suportado neste navegador/dispositivo.";
    return;
  }
  try {
    stopScreen();
    screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    screenVideo.srcObject = screenStream;
    screenPlaceholder.classList.add("hidden");
    screenStatus.textContent = "Captura de tela ativa.";
    screenStream.getVideoTracks()[0]?.addEventListener("ended", () => {
      stopScreen();
      screenStatus.textContent = "Captura encerrada.";
    });
  } catch (err) {
    screenStatus.textContent = `Captura cancelada ou indisponível: ${err.message}`;
  }
});

document.getElementById("screen-stop").addEventListener("click", () => {
  stopScreen();
  screenStatus.textContent = "Captura desligada.";
});

// Teste de frequência de áudio contínuo (Web Audio API)
const audioStatus = document.getElementById("audio-status");
let audioCtx = null;
let activeOsc = null;
let activeGain = null;

function stopTone() {
  if (activeOsc) {
    try {
      activeOsc.stop();
      activeOsc.disconnect();
    } catch (_) {}
    activeOsc = null;
  }
  if (activeGain) {
    try {
      activeGain.disconnect();
    } catch (_) {}
    activeGain = null;
  }
  if (audioStatus) audioStatus.textContent = "Som parado.";
}

function playTone(hz) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    if (audioStatus) audioStatus.textContent = "Web Audio API indisponível.";
    return;
  }
  stopTone();
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(hz, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();

  activeOsc = osc;
  activeGain = gain;
  if (audioStatus) audioStatus.textContent = `Tocando continuamente: ${hz} Hz (clique em Parar Som para encerrar).`;
}

document.querySelectorAll(".freq-btn").forEach((btn) => {
  btn.addEventListener("click", () => playTone(Number(btn.dataset.freq)));
});

const audioStopBtn = document.getElementById("audio-stop");
if (audioStopBtn) {
  audioStopBtn.addEventListener("click", stopTone);
}

// Teste de vibração contínuo até parar (Vibration API)
const vibStatus = document.getElementById("vib-status");
const VIB_CONFIG = {
  short: { pulse: 200, interval: 420 },
  long: { pulse: 600, interval: 850 },
  double: { pulse: [180, 90, 180], interval: 680 }
};
let vibTimer = null;

function stopVibration() {
  if (vibTimer) {
    clearInterval(vibTimer);
    vibTimer = null;
  }
  if (typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(0);
    } catch (_) {}
  }
  if (vibStatus) vibStatus.textContent = "Vibração parada.";
}

function triggerVibration(mode = "long") {
  if (typeof navigator.vibrate !== "function") {
    if (vibStatus) vibStatus.textContent = "Vibration API não suportada neste navegador/dispositivo.";
    return false;
  }
  stopVibration();
  const cfg = VIB_CONFIG[mode] || VIB_CONFIG.long;

  const sendPulse = () => {
    try {
      navigator.vibrate(0);
      return navigator.vibrate(cfg.pulse);
    } catch (_) {
      return false;
    }
  };

  const firstOk = sendPulse();
  vibTimer = setInterval(sendPulse, cfg.interval);
  if (vibStatus) {
    vibStatus.textContent = firstOk
      ? `Vibração contínua ativa (${mode}) — clique em Parar para encerrar.`
      : "Pulso contínuo iniciado (se não sentir no aparelho, o Android/navegador bloqueou o motor háptico).";
  }
  return firstOk;
}

document.querySelectorAll(".vib-btn").forEach((btn) => {
  btn.addEventListener("click", () => triggerVibration(btn.dataset.pattern));
});

document.getElementById("vib-stop").addEventListener("click", stopVibration);

// Face ID / Biometria via WebAuthn (autenticador da plataforma)
const bioOutput = document.getElementById("bio-output");

async function checkBiometricsSupport() {
  if (!window.PublicKeyCredential || !navigator.credentials) {
    bioOutput.textContent = "WebAuthn não disponível neste navegador.";
    return false;
  }
  if (!window.isSecureContext) {
    bioOutput.textContent = "Requer contexto seguro (HTTPS ou localhost) para testar biometria.";
    return false;
  }
  try {
    const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    bioOutput.textContent = available
      ? "Autenticador biométrico da plataforma disponível (Face ID / Touch ID / Biometria do aparelho)."
      : "Autenticador biométrico da plataforma não detectado ou não configurado neste aparelho.";
    return available;
  } catch (err) {
    bioOutput.textContent = `Erro ao verificar biometria: ${err.message}`;
    return false;
  }
}

async function runBiometricTest() {
  const supported = await checkBiometricsSupport();
  if (!supported) return;
  try {
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const userId = crypto.getRandomValues(new Uint8Array(16));
    const cred = await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: { name: "Painel Web Diagnóstico" },
        user: { id: userId, name: "diag@local", displayName: "Teste Local" },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required"
        },
        timeout: 45000
      }
    });
    bioOutput.textContent = cred
      ? "Sucesso: prompt biométrico (Face ID / Touch ID / Biometria) validado localmente."
      : "Teste biométrico concluído sem credencial.";
  } catch (err) {
    bioOutput.textContent = `Falha/cancelado no teste biométrico: ${err.message}`;
  }
}

document.getElementById("bio-check").addEventListener("click", checkBiometricsSupport);
document.getElementById("bio-test").addEventListener("click", runBiometricTest);

// Sensores & Sistema
const sysInfoEl = document.getElementById("sys-info");
const motionInfoEl = document.getElementById("motion-info");
let motionActive = false;

async function refreshSystemInfo() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  let batText = "Bateria: indisponível";
  if (typeof navigator.getBattery === "function") {
    try {
      const b = await navigator.getBattery();
      batText = `Bateria: ${Math.round(b.level * 100)}% (${b.charging ? "carregando" : "na bateria"})`;
    } catch (_) {}
  }
  const netText = `Rede: ${navigator.onLine ? "Online" : "Offline"}${conn?.effectiveType ? ` (${conn.effectiveType})` : ""}`;
  const screenText = `Tela: ${window.screen.width}x${window.screen.height} @ ${window.devicePixelRatio || 1}x | Idioma: ${navigator.language}`;
  const uaText = `Agente: ${navigator.userAgent}`;
  if (sysInfoEl) {
    sysInfoEl.innerHTML = [
      `<div>${batText}</div>`,
      `<div>${netText}</div>`,
      `<div>${screenText}</div>`,
      `<div class="break-all">${uaText}</div>`
    ].join("");
  }
}

function handleMotion(e) {
  const a = e.accelerationIncludingGravity || {};
  motionInfoEl.textContent =
    `Aceleração (c/ gravidade): X=${(a.x ?? 0).toFixed(2)} | Y=${(a.y ?? 0).toFixed(2)} | Z=${(a.z ?? 0).toFixed(2)}`;
}

function handleOrientation(e) {
  const existing = motionInfoEl.textContent.split("\n")[0];
  motionInfoEl.textContent =
    `${existing}\nOrientação: alpha=${(e.alpha ?? 0).toFixed(1)}° | beta=${(e.beta ?? 0).toFixed(1)}° | gamma=${(e.gamma ?? 0).toFixed(1)}°`;
}

async function startSensors() {
  await refreshSystemInfo();
  if (motionActive) return;
  if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
    try {
      const res = await DeviceMotionEvent.requestPermission();
      if (res !== "granted") {
        motionInfoEl.textContent = "Permissão de sensores negada no iOS.";
        return;
      }
    } catch (err) {
      motionInfoEl.textContent = `Erro permissão sensores: ${err.message}`;
      return;
    }
  }
  window.addEventListener("devicemotion", handleMotion);
  window.addEventListener("deviceorientation", handleOrientation);
  motionActive = true;
  motionInfoEl.textContent = "Sensores ativos — mova o aparelho...";
}

function stopSensors() {
  window.removeEventListener("devicemotion", handleMotion);
  window.removeEventListener("deviceorientation", handleOrientation);
  motionActive = false;
  motionInfoEl.textContent = "Acelerômetro / Orientação: parado.";
}

document.getElementById("sensor-start").addEventListener("click", startSensors);
document.getElementById("sensor-stop").addEventListener("click", stopSensors);
refreshSystemInfo();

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

// CMD local
const cmdOut = document.getElementById("cmd-out");
const cmdIn = document.getElementById("cmd-in");

function writeLog(text, colorClass = "text-slate-200") {
  const line = document.createElement("div");
  line.className = colorClass;
  line.textContent = text;
  cmdOut.appendChild(line);
  cmdOut.scrollTop = cmdOut.scrollHeight;
}

document.getElementById("cmd-clear").addEventListener("click", () => {
  cmdOut.innerHTML = "";
});

document.getElementById("cmd-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = cmdIn.value.trim();
  cmdIn.value = "";
  if (!raw) return;

  writeLog(`> ${raw}`, "text-sky-400");
  const [cmd, arg] = raw.toLowerCase().split(/\s+/);

  if (cmd === "help") {
    writeLog("Comandos: help, cam, cams, usb, som [hz], vib, bio, clear");
  } else if (cmd === "cam") {
    startCamera(arg || null);
    writeLog("Abrindo câmera...", "text-emerald-300");
  } else if (cmd === "cams") {
    refreshCameras(true).then((devs) => {
      if (!devs.length) {
        writeLog("Nenhuma câmera encontrada.", "text-amber-300");
      } else {
        devs.forEach((d, i) => writeLog(`[${i}] ${d.label || "Sem nome"} -> ${d.deviceId}`, "text-emerald-300"));
      }
    });
  } else if (cmd === "usb") {
    writeLog(
      activeUsb
        ? `USB autorizado: ${activeUsb.productName || "USB"} (VID 0x${activeUsb.vendorId.toString(16).toUpperCase()})`
        : "Nenhum USB autorizado na sessão.",
      "text-emerald-300"
    );
  } else if (cmd === "som") {
    if (arg === "stop" || arg === "parar" || arg === "off") {
      stopTone();
      writeLog("Som parado.", "text-emerald-300");
    } else {
      const hz = Number(arg) || 440;
      playTone(hz);
      writeLog(`Tocando continuamente ${hz} Hz (use 'som parar' para desligar)...`, "text-emerald-300");
    }
  } else if (cmd === "vib") {
    if (arg === "stop" || arg === "parar" || arg === "off") {
      stopVibration();
      writeLog("Vibração parada.", "text-emerald-300");
    } else {
      triggerVibration(arg || "long");
      writeLog(`Vibração contínua (${arg || "long"}) iniciada (use 'vib parar' para desligar).`, "text-emerald-300");
    }
  } else if (cmd === "bio") {
    writeLog("Acionando teste biométrico...", "text-emerald-300");
    runBiometricTest();
  } else if (cmd === "clear") {
    cmdOut.innerHTML = "";
  } else {
    writeLog("Comando desconhecido. Digite 'help'.", "text-rose-400");
  }
});

writeLog("CMD pronto. Digite 'help'.", "text-sky-400");
