const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "HELLO010101AIJSHTMLCSS";
const matrix = letters.split("");

const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function draw() {

    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0F0";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const text = matrix[Math.floor(Math.random() * matrix.length)];

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
            drops[i] = 0;

        drops[i]++;
    }

}

setInterval(draw, 33);

const API_KEY = "YOUR_API_KEY_HERE";

async function sendMessage() {

    let input = document.getElementById("userInput").value;
    let chatbox = document.getElementById("chatbox");

    if (input.trim() === "") return;

    // Show user message
    chatbox.innerHTML += `<div class="user">You: ${input}</div>`;

    document.getElementById("userInput").value = "";

    // Ask AI
    let reply = await askAI(input);

    // Show AI reply
    chatbox.innerHTML += `<div class="ai">AI: ${reply}</div>`;

    chatbox.scrollTop = chatbox.scrollHeight;
}

async function askAI(message) {
    const prompt = `
You are Shinchan from Crayon Shin-chan.
Talk like a naughty funny kid and keep answers short.

User: ${message}
`;

    const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        }
    );

    const data = await response.json();

    return data.candidates[0].content.parts[0].text;
}