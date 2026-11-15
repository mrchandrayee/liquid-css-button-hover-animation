const demos = [
  { name: "Liquid Wave", label: "Liquid Wave", className: "wave-btn" },
  { name: "Goo Bubble", label: "Goo Bubble", className: "goo-btn" },
  { name: "Neon Liquid", label: "Neon Liquid", className: "neon-btn" },
  { name: "Glass Spin", label: "Glass Spin", className: "glass-btn" },
  { name: "Lava Fire", label: "Lava Fire", className: "lava-btn" }
];

const button = document.getElementById("effectButton");
const buttonText = document.getElementById("buttonText");
const caption = document.getElementById("previewCaption");
const code = document.querySelector("#codeContent code");
const count = document.getElementById("slideCount");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
let current = 0;

const sourceSnippets = [
'.wave-btn::before{\n  content:""; position:absolute;\n  width:220%; height:300%;\n  left:-60%; top:100%;\n  background:linear-gradient(90deg,#00eaff,#8077ff,#00eaff);\n  border-radius:45%; transition:1s;\n}\n.wave-btn:hover::before{\n  top:-90%;\n  animation:waveRotate 5s linear infinite;\n}\n.wave-btn:hover{\n  box-shadow:0 0 15px #00eaff, 0 0 40px #00eaff;\n  transform:translateY(-5px);\n}\n@keyframes waveRotate{\n  from{transform:rotate(0deg)}\n  to{transform:rotate(360deg)}\n}',
'.goo-btn::before,.goo-btn::after{\n  content:""; position:absolute;\n  border-radius:50%; filter:blur(3px);\n  transition:.8s;\n}\n.goo-btn::before{\n  width:140px; height:140px;\n  left:-180px; top:-50px;\n  background:radial-gradient(circle,#00eaff,#2563eb);\n}\n.goo-btn::after{\n  width:130px; height:130px;\n  right:-180px; bottom:-50px;\n  background:radial-gradient(circle,#ff00d4,#7c3aed);\n}\n.goo-btn:hover::before{\n  left:30px; transform:scale(1.4) rotate(25deg);\n}\n.goo-btn:hover::after{\n  right:25px; transform:scale(1.5) rotate(-25deg);\n}\n.goo-btn:hover{\n  transform:scale(1.08);\n  box-shadow:0 0 20px #7c3aed, 0 0 60px rgba(124,58,237,.5);\n}',
'.neon-btn::before{\n  content:""; position:absolute;\n  width:250%; height:250%;\n  left:-75%; top:100%;\n  border-radius:45%;\n  background:linear-gradient(45deg,#00ffcc,#00eaff,#00ff88,#00ffcc);\n  transition:1s;\n}\n.neon-btn:hover::before{\n  top:-75%;\n  animation:neonSpin 4s linear infinite;\n}\n.neon-btn:hover{\n  color:#001414;\n  box-shadow:0 0 10px #00ffcc, 0 0 30px #00ffcc,\n    0 0 70px rgba(0,255,204,.5);\n  transform:translateY(-5px);\n}\n@keyframes neonSpin{\n  to{transform:rotate(360deg)}\n}',
'.glass-btn::before{\n  content:""; position:absolute;\n  width:170%; height:280%;\n  left:-35%; top:100%;\n  border-radius:45%;\n  background:linear-gradient(135deg,\n    rgba(255,0,204,.7),rgba(0,234,255,.7));\n  filter:blur(5px); transition:1s;\n}\n.glass-btn:hover::before{\n  top:-100%;\n  animation:glassSpin 6s linear infinite;\n}\n.glass-btn:hover{\n  transform:translateY(-7px) scale(1.03);\n  box-shadow:0 0 20px rgba(0,234,255,.5),\n    0 0 50px rgba(255,0,204,.3);\n}\n@keyframes glassSpin{\n  to{transform:rotate(360deg)}\n}',
'.lava-btn::before{\n  content:""; position:absolute; width:200%; height:250%;\n  left:-50%; top:100%; border-radius:45%;\n  background:linear-gradient(135deg,#ff0055,#ff7a00,#ff003c);\n  transition:1s;\n}\n.lava-btn::after{\n  content:""; position:absolute; width:160%; height:280%;\n  left:-30%; top:120%; border-radius:45%;\n  background:linear-gradient(135deg,#ffe000,#ff6a00,#ff003c);\n  opacity:.8; transition:1.2s;\n}\n.lava-btn:hover::before{\n  top:-70%; animation:lavaOne 5s linear infinite;\n}\n.lava-btn:hover::after{\n  top:-60%; animation:lavaTwo 7s linear infinite;\n}\n.lava-btn:hover{\n  transform:translateY(-6px) scale(1.04);\n  box-shadow:0 0 20px #ff0055, 0 0 50px rgba(255,78,0,.6);\n}\n@keyframes lavaOne{\n  from{transform:rotate(0deg)} to{transform:rotate(360deg)}\n}\n@keyframes lavaTwo{\n  from{transform:rotate(360deg)} to{transform:rotate(0deg)}\n}'
];

function renderDemo() {
  const demo = demos[current];
  button.className = `effect-button ${demo.className}`;
  buttonText.textContent = demo.label;
  caption.textContent = demo.label;
  code.textContent = sourceSnippets[current];
  count.textContent = `${current + 1} / ${demos.length}`;
  previous.disabled = current === 0;
  next.disabled = current === demos.length - 1;
}

previous.addEventListener("click", () => {
  if (current > 0) {
    current -= 1;
    renderDemo();
  }
});

next.addEventListener("click", () => {
  if (current < demos.length - 1) {
    current += 1;
    renderDemo();
  }
});

// Allow touch devices to toggle the hover state with a tap.
button.addEventListener("click", () => {
  if (window.matchMedia("(hover: none)").matches) {
    button.classList.toggle("is-active");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" && current < demos.length - 1) {
    current += 1;
    renderDemo();
  } else if (event.key === "ArrowLeft" && current > 0) {
    current -= 1;
    renderDemo();
  }
});

renderDemo();
