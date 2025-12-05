const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

const API_URL = "http://localhost:3000/api/chat";
let conversationHistory = [];

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  conversationHistory.push({
    role: "user",
    content: userMessage,
  });

  const thinkingMsg = appendMessage("bot", "Thinking...");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        conversation: conversationHistory,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    thinkingMsg.remove();

    if (data.result) {
      appendMessage("bot", data.result);
      conversationHistory.push({
        role: "model",
        content: data.result,
      });
    } else {
      appendMessage("bot", "Sorry, no response received.");
    }
  } catch (error) {
    console.error("Error:", error);
    thinkingMsg.remove();
    appendMessage("bot", "Failed to get response from server.");
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg; // ← PENTING: untuk bisa remove thinking message
}
