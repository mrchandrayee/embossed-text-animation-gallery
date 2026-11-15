const animations = [
  {
    title: "EMBOSS",
    className: "anim-1",
    code: `.demo-text {
  color: #17263b;
  font-weight: 900;
  letter-spacing: 5px;
  text-shadow:
    -2px -2px 3px rgba(94,231,255,.25),
     4px 4px 7px rgba(0,0,0,.9);
}
.anim-1 {
  font-size: 55px;
  animation: press 2.5s ease-in-out infinite;
}
@keyframes press {
  0%, 100% {
    transform: scale(1);
    text-shadow: -2px -2px 3px rgba(94,231,255,.25),
                 4px 4px 7px rgba(0,0,0,.9);
  }
  50% {
    transform: scale(1.3);
    text-shadow: -2px -2px 3px rgba(94,231,255,.25),
                 4px 4px 7px rgba(0,0,0,.9);
  }
}`
  },
  {
    title: "SHINE",
    className: "anim-2",
    code: `.anim-2 {
  font-size: 50px;
  background: linear-gradient(
    110deg,
    #29415d,
    #17263b 30%,
    #5ee7ff 48%,
    #ffffff 50%,
    #5ee7ff 52%,
    #17263b 70%,
    #29415d
  );
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shine 3s linear infinite;
}
@keyframes shine {
  from { background-position: 250% 0; }
  to { background-position: -250% 0; }
}`
  },
  {
    title: "RISE",
    className: "anim-3",
    code: `.anim-3 {
  font-size: 55px;
  animation: rise 2.5s ease-in-out infinite;
}
@keyframes rise {
  0%, 100% {
    transform: translateY(18px) rotateX(15deg);
    text-shadow: -2px -2px 3px rgba(94,231,255,.25),
                 4px 4px 7px rgba(0,0,0,.9);
  }
  50% {
    transform: translateY(-3px) rotateX(0deg);
  }
}`
  },
  {
    title: "CLICK",
    className: "anim-4",
    code: `.anim-4 {
  font-size: 52px;
  padding: 20px 35px;
  border-radius: 15px;
  color: #17263b;
  cursor: pointer;
  transition: .35s ease;
  box-shadow:
    7px 7px 14px rgba(0,0,0,.75),
    -6px -6px 12px rgba(94,231,255,.08);
}
.anim-4:active {
  transform: translateY(2px) scale(.98);
  box-shadow:
    inset 7px 7px 14px rgba(0,0,0,.75),
    inset -6px -6px 12px rgba(94,231,255,.08);
}`
  },
  {
    title: "WAVE!",
    className: "wave",
    code: `.wave {
  display: flex;
  gap: 4px;
}
.wave span {
  color: #17263b;
  font-size: 55px;
  font-weight: 900;
  letter-spacing: 2px;
  text-shadow:
    -2px -2px 3px rgba(94,231,255,.25),
    5px 8px 9px rgba(0,0,0,.9);
  animation: wave 1.5s ease-in-out infinite;
}
.wave span:nth-child(1) { animation-delay: 0s; }
.wave span:nth-child(2) { animation-delay: .1s; }
.wave span:nth-child(3) { animation-delay: .2s; }
.wave span:nth-child(4) { animation-delay: .3s; }
.wave span:nth-child(5) { animation-delay: .4s; }
@keyframes wave {
  0%, 100% { transform: translateY(0); }
  50% {
    transform: translateY(-18px);
    color: #1b3049;
    text-shadow: -2px -2px 4px rgba(94,231,255,.45),
                 5px 8px 9px rgba(0,0,0,.9);
  }
}`
  }
];

const demoText = document.querySelector("#demoText");
const codeOutput = document.querySelector("#codeOutput");
const counter = document.querySelector("#counter");
const numberButtons = [...document.querySelectorAll(".number-btn")];
const copyBtn = document.querySelector("#copyBtn");
let currentIndex = 0;

function renderAnimation(index) {
  currentIndex = (index + animations.length) % animations.length;
  const item = animations[currentIndex];

  demoText.className = `demo-text ${item.className}`;
  demoText.replaceChildren();

  if (currentIndex === 4) {
    [...item.title].forEach(letter => {
      const span = document.createElement("span");
      span.textContent = letter;
      demoText.appendChild(span);
    });
  } else {
    demoText.textContent = item.title;
  }

  counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / 05`;
  codeOutput.textContent = item.code;
  numberButtons.forEach((button, i) => {
    const active = i === currentIndex;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "true" : "false");
  });
  copyBtn.textContent = "COPY CSS";
}

numberButtons.forEach(button => {
  button.addEventListener("click", () => renderAnimation(Number(button.dataset.index)));
});
document.querySelector("#prevBtn").addEventListener("click", () => renderAnimation(currentIndex - 1));
document.querySelector("#nextBtn").addEventListener("click", () => renderAnimation(currentIndex + 1));

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(animations[currentIndex].code);
    copyBtn.textContent = "COPIED!";
  } catch {
    copyBtn.textContent = "COPY BLOCKED";
  }
  window.setTimeout(() => copyBtn.textContent = "COPY CSS", 1300);
});

demoText.addEventListener("click", () => {
  if (currentIndex === 3) {
    demoText.classList.add("pressed");
    window.setTimeout(() => demoText.classList.remove("pressed"), 220);
  }
});

renderAnimation(0);
