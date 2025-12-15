const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://chat-backend-p2wv.onrender.com";


const socket = io(API_URL);


const username = localStorage.getItem("username");
const room = "general";

if (!username) {
  window.location.href = "index.html";
}

socket.emit("join", { username, room });

const messagesDiv = document.getElementById("messages");
const typingEl = document.getElementById("typing");
const msgInput = document.getElementById("msg");

msgInput.addEventListener("input", () => {
  socket.emit("typing", username);
});

socket.on("typing", user => {
  typingEl.innerText = `${user} is typing...`;
  setTimeout(() => typingEl.innerText = "", 1000);
});

socket.on("receive-message", data => {
  messagesDiv.innerHTML += `
    <div class="mb-2">
      <b>${data.sender}:</b> ${data.message}
    </div>
  `;
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

function send() {
  socket.emit("send-message", {
    sender: username,
    room,
    message: msgInput.value
  });
  msgInput.value = "";
}
