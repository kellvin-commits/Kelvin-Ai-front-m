const chatBox = document.getElementById("chat");
const messageInput = document.getElementById("message");
const API_BASE_URL='https://kelvin-ai-assistant-node-1.onrender.com';
async function sendMessage(msg = null) {
  const message = msg || messageInput.value;
  if (!message){
    alert("Please Enter the message in the textbox!!")
    return
  }

  // Show user message
  chatBox.innerHTML += `<div class="msg user"><strong>You:</strong> ${message}</div>`;

  // Add typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "typing ai";
  typingIndicator.innerHTML = "<span></span><span></span><span></span>";
  chatBox.appendChild(typingIndicator);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const res = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    
    typingIndicator.remove();

    
    chatBox.innerHTML += `<div class="msg ai"><strong>KELVIN AI:</strong> ${data.reply}</div>`;

    
    const utterance = new SpeechSynthesisUtterance(data.reply);
    speechSynthesis.speak(utterance);

  } catch (error) {
    console.error("Error:", error);
    typingIndicator.remove();
    chatBox.innerHTML += `<div class="msg ai error">❌ Failed to connect to AI server.</div>`;
  }

  
  messageInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = function(event) {
    const voiceText = event.results[0][0].transcript;
    messageInput.value = voiceText;
    sendMessage(voiceText);
  };

  recognition.onerror = function(event) {
    console.error("Voice recognition error:", event.error);
  };
}
