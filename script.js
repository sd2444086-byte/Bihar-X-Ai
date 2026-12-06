
// ==================================
// BIHAR X AI - MAIN JAVASCRIPT
// ==================================

const message = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.getElementById("chatArea");
const welcome = document.getElementById("welcome");

const menuBtn = document.getElementById("menuBtn");
const dropdown = document.getElementById("dropdown");

const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const closeSettings = document.getElementById("closeSettings");

const newChat = document.getElementById("newChat");
const historyBtn = document.getElementById("historyBtn");
const memoryBtn = document.getElementById("memoryBtn");
const aboutBtn = document.getElementById("aboutBtn");
const installBtn = document.getElementById("installBtn");

const voiceBtn = document.getElementById("voiceBtn");
const imageBtn = document.getElementById("imageBtn");
const attachBtn = document.getElementById("attachBtn");
const imageInput = document.getElementById("imageInput");

// Menu open / close
if (menuBtn && dropdown) {
  menuBtn.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
  });

  document.addEventListener("click", (event) => {
    if (!menuBtn.contains(event.target) &&
        !dropdown.contains(event.target)) {
      dropdown.classList.add("hidden");
    }
  });
}

// Settings
if (settingsBtn && settingsModal) {
  settingsBtn.addEventListener("click", () => {
    settingsModal.classList.remove("hidden");
    dropdown?.classList.add("hidden");
  });
}

if (closeSettings && settingsModal) {
  closeSettings.addEventListener("click", () => {
    settingsModal.classList.add("hidden");
  });
}

// Add chat message
function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = text;
  chatArea.appendChild(div);
  chatArea.scrollTop = chatArea.scrollHeight;
}

// Send message
function sendMessage() {
  if (!message || !chatArea) return;

  const text = message.value.trim();
  if (!text) return;

  welcome?.classList.add("hidden");

  addMessage(text, "user-message");
  message.value = "";

  // Real AI backend will be connected later.
  const notice = document.createElement("div");
  notice.className = "message ai-message";
  notice.textContent =
    "Bihar X AI का AI बैकएंड अभी कनेक्ट नहीं हुआ है। इसे अगले चरण में सुरक्षित तरीके से जोड़ेंगे।";

  chatArea.appendChild(notice);
  chatArea.scrollTop = chatArea.scrollHeight;
}

sendBtn?.addEventListener("click", sendMessage);

message?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

// New Chat
newChat?.addEventListener("click", () => {
  if (chatArea) {
    chatArea.innerHTML = "";
    if (welcome) {
      chatArea.appendChild(welcome);
      welcome.classList.remove("hidden");
    }
  }
  message.value = "";
  dropdown?.classList.add("hidden");
});

// History - placeholder until database is connected
historyBtn?.addEventListener("click", () => {
  alert("Chat History डेटाबेस जुड़ने के बाद उपलब्ध होगा।");
  dropdown?.classList.add("hidden");
});

// Memory - placeholder until secure backend is connected
memoryBtn?.addEventListener("click", () => {
  alert("Chat Memory सुरक्षित बैकएंड जुड़ने के बाद उपलब्ध होगी।");
  dropdown?.classList.add("hidden");
});

// About
aboutBtn?.addEventListener("click", () => {
  alert("Bihar X AI\nYour Intelligence. Our Bihar.");
  dropdown?.classList.add("hidden");
});

// Install PWA
let installPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

installBtn?.addEventListener("click", async () => {
  if (!installPrompt) {
    alert("ऐप इंस्टॉल का विकल्प ब्राउज़र मेन्यू में भी देखें।");
    return;
  }

  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
});

// Image selection
imageBtn?.addEventListener("click", () => imageInput?.click());
attachBtn?.addEventListener("click", () => imageInput?.click());

imageInput?.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (file) {
    alert("फाइल चुनी गई: " + file.name +
      "\nइमेज समझने की सुविधा AI बैकएंड से जुड़ेगी।");
  }
});

// Voice input
voiceBtn?.addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("आपके ब्राउज़र में Voice Recognition उपलब्ध नहीं है।");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "hi-IN";

  recognition.onresult = (event) => {
    message.value += event.results[0][0].transcript;
  };

  recognition.start();
});

// PWA Service Worker registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log("Service Worker:", error));
  });
}
