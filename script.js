let recognition;

// 🎤 Voice Input
function startListening() {
  const lang = document.getElementById("languageSelect").value;

  recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = lang;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.start();

  recognition.onresult = function(event) {
    const speechText = event.results[0][0].transcript;
    document.getElementById("userInput").value = speechText;
    sendMessage();
  };

  recognition.onerror = function() {
    alert("Voice not detected. Try again.");
  };
}

// 🔊 Voice Output
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = document.getElementById("languageSelect").value;
  window.speechSynthesis.speak(speech);
}

// 💬 Chat + Analysis
function sendMessage() {
  const inputBox = document.getElementById("userInput");
  const chatbox = document.getElementById("chatbox");

  const clarityUI = document.getElementById("clarity");
  const confidenceUI = document.getElementById("confidence");
  const subjectUI = document.getElementById("subject");

  const userText = inputBox.value.trim();
  if (!userText) return;

  chatbox.innerHTML += `<p class="user"><b>You:</b> ${userText}</p>`;

  const text = userText.toLowerCase();

  let reply = "";
  let clarity = "Good";
  let confidence = "Normal";
  let subject = "General";

  // 📚 Subject Detection
  if (text.includes("algebra")) subject = "Algebra";
  if (text.includes("factor")) subject = "Factorization";
  if (text.includes("math")) subject = "Maths";

  // 🧠 Clarity Detection
  if (
    text.includes("don't understand") ||
    text.includes("did not understand") ||
    text.includes("confused")
  ) {
    reply = "It's okay. Tell me exactly what part is confusing.";
    clarity = "Low";
  }

  // 😟 Confidence Detection
  else if (
    text.includes("i am bad") ||
    text.includes("scared") ||
    text.includes("afraid")
  ) {
    reply = "Don't worry. We'll learn slowly together.";
    confidence = "Low";
  }

  // 🧮 Factorization Help
  else if (text.includes("factor")) {
    reply = "Factorization means breaking expressions into simpler parts. Example: x² + 5x = x(x + 5).";
  }

  // ✏️ Solve
  else if (text.includes("solve")) {
    reply = "Sure. Please give the full question.";
  }

  // 📖 Explain
  else if (text.includes("explain")) {
    reply = "Tell me the topic and I will explain it simply.";
  }

  else {
    reply = "Tell me more about what you're stuck on.";
  }

  chatbox.innerHTML += `<p class="bot"><b>EduPulse:</b> ${reply}</p>`;

  // Speak reply
  speak(reply);

  // Update analysis
  clarityUI.textContent = clarity;
  confidenceUI.textContent = confidence;
  subjectUI.textContent = subject;

  inputBox.value = "";
  chatbox.scrollTop = chatbox.scrollHeight;
}