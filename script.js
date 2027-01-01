const clockEl = document.getElementById("clock");
const clockBlockEl = document.getElementById("clockBlock");
const autocompleteEl = document.getElementById("autocompletePill");
const codeAreaEl = document.getElementById("codeArea");
const errorsCountEl = document.getElementById("errorsCount");
const errorsLabelEl = document.getElementById("errorsLabel");
const dotsGridEl = document.getElementById("dotsGrid");
const editorCardEl = document.getElementById("editorCard");
const greetingCardEl = document.getElementById("greetingCard");
const toastBugEl = document.getElementById("toastBug");
const toastIconEl = document.getElementById("toastIcon");
const toastTitleEl = document.getElementById("toastTitle");
const toastBodyEl = document.getElementById("toastBody");
const replayBtn = document.getElementById("replayBtn");

const TOTAL_DOTS = 10;
const timers = [];
let currentMessageIndex = 0;

function schedule(fn, delay) {
  const id = setTimeout(fn, delay);
  timers.push(id);
  return id;
}

function clearAllTimers() {
  while (timers.length) clearTimeout(timers.pop());
}

// Messages qui défilent un par un dans la carte du bas
const messages = [
  {
    icon: "🐛",
    title: "1 new bug found",
    body: "See you tomorrow"
  },
  {
    icon: "🎉",
    title: "2027 Update Installed",
    body: "More skills, teamwork & fewer bugs"
  },
  {
    icon: "🥳",
    title: "Happy New Year, everyone!",
    body: "Keep learning, keep coding in 2027 ❤️"
  },
  {
    icon: "❤️",
    title: "HackYourFuture family",
    body: "Thank you for the support & teamwork"
  },
  {
    icon: "💻",
    title: "Foundation Project loading...",
    body: "Coming soon after the holidays!"
  }
];

const steps = [
  {
    errors: 10,
    lines: [
      `<span class="err">improt</span> { hope } <span class="kw">from</span> <span class="str">"2027"</span>;`,
      `<span class="kw">const</span> year = <span class="err"><span class="num">2026</span></span>;`,
      `<span class="err">cosnt</span> me = <span class="kw">new</span> <span class="fn">Developer</span>();`,
      `me.<span class="err">bulid</span>(<span class="str">"full-stack"</span>);`,
      `me.<span class="err">laern</span>(<span class="str">"every day"</span>);`,
      `me.<span class="err">shrae</span>(<span class="str">"with HYF"</span>);`,
      `<span class="kw">while</span> (coffee.<span class="err">lfet</span>) {`,
      `  me.<span class="err">debgu</span>();`,
      `}`,
      `<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Happy New Year"</span>, year);`
    ]
  },
  {
    errors: 8,
    lines: [
      `<span class="kw">import</span> { hope } <span class="kw">from</span> <span class="str">"2027"</span>;`,
      `<span class="kw">const</span> year = <span class="err"><span class="num">2026</span></span>;`,
      `<span class="kw">const</span> me = <span class="kw">new</span> <span class="fn">Developer</span>();`,
      `me.<span class="err">bulid</span>(<span class="str">"full-stack"</span>);`,
      `me.<span class="err">laern</span>(<span class="str">"every day"</span>);`,
      `me.<span class="err">shrae</span>(<span class="str">"with HYF"</span>);`,
      `<span class="kw">while</span> (coffee.<span class="err">lfet</span>) {`,
      `  me.<span class="err">debgu</span>();`,
      `}`,
      `<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Happy New Year"</span>, year);`
    ]
  },
  {
    errors: 6,
    lines: [
      `<span class="kw">import</span> { hope } <span class="kw">from</span> <span class="str">"2027"</span>;`,
      `<span class="kw">const</span> year = <span class="err"><span class="num">2026</span></span>;`,
      `<span class="kw">const</span> me = <span class="kw">new</span> <span class="fn">Developer</span>();`,
      `me.<span class="fn">build</span>(<span class="str">"full-stack"</span>);`,
      `me.<span class="fn">learn</span>(<span class="str">"every day"</span>);`,
      `me.<span class="err">shrae</span>(<span class="str">"with HYF"</span>);`,
      `<span class="kw">while</span> (coffee.<span class="err">lfet</span>) {`,
      `  me.<span class="fn">debug</span>();`,
      `}`,
      `<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Happy New Year"</span>, year);`
    ]
  },
  {
    errors: 4,
    lines: [
      `<span class="kw">import</span> { hope } <span class="kw">from</span> <span class="str">"2027"</span>;`,
      `<span class="kw">const</span> year = <span class="err"><span class="num">2026</span></span>;`,
      `<span class="kw">const</span> me = <span class="kw">new</span> <span class="fn">Developer</span>();`,
      `me.<span class="fn">build</span>(<span class="str">"full-stack"</span>);`,
      `me.<span class="fn">learn</span>(<span class="str">"every day"</span>);`,
      `me.<span class="fn">share</span>(<span class="str">"with HYF"</span>);`,
      `<span class="kw">while</span> (coffee.<span class="err">lfet</span>) {`,
      `  me.<span class="fn">debug</span>();`,
      `}`,
      `<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Happy New Year"</span>, year);`
    ]
  },
  {
    errors: 2,
    lines: [
      `<span class="kw">import</span> { hope } <span class="kw">from</span> <span class="str">"2027"</span>;`,
      `<span class="kw">const</span> year = <span class="num">2027</span>;`,
      `<span class="kw">const</span> me = <span class="kw">new</span> <span class="fn">Developer</span>();`,
      `me.<span class="fn">build</span>(<span class="str">"full-stack"</span>);`,
      `me.<span class="fn">learn</span>(<span class="str">"every day"</span>);`,
      `me.<span class="fn">share</span>(<span class="str">"with HYF"</span>);`,
      `<span class="kw">while</span> (coffee.<span class="err">left</span>) {`,
      `  me.<span class="fn">debug</span>();`,
      `}`,
      `<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Happy New Year"</span>, year);`
    ]
  },
  {
    errors: 0,
    lines: [
      `<span class="kw">import</span> { hope } <span class="kw">from</span> <span class="str">"2027"</span>;`,
      `<span class="kw">const</span> year = <span class="num">2027</span>;`,
      `<span class="kw">const</span> me = <span class="kw">new</span> <span class="fn">Developer</span>();`,
      `me.<span class="fn">build</span>(<span class="str">"full-stack"</span>);`,
      `me.<span class="fn">learn</span>(<span class="str">"every day"</span>);`,
      `me.<span class="fn">share</span>(<span class="str">"with HYF"</span>);`,
      `<span class="kw">while</span> (coffee.left) {`,
      `  me.<span class="fn">debug</span>();`,
      `}`,
      `<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"Happy New Year"</span>, year);`
    ]
  }
];

function renderDots(fixedCount) {
  dotsGridEl.innerHTML = "";
  for (let i = 0; i < TOTAL_DOTS; i++) {
    const dot = document.createElement("span");
    dot.className = "dot" + (i < fixedCount ? " ok" : "");
    dotsGridEl.appendChild(dot);
  }
}

function renderStep(step) {
  codeAreaEl.innerHTML = step.lines
    .map((line) => `<div class="code-line">${line}</div>`)
    .join("");

  errorsCountEl.textContent = String(step.errors);
  errorsLabelEl.textContent = step.errors === 1 ? "error" : "errors";
  errorsCountEl.classList.toggle("clean", step.errors === 0);
  renderDots(TOTAL_DOTS - step.errors);
}

function setToastMessage(msg, isFirst = false) {
  if (isFirst) {
    toastIconEl.textContent = msg.icon;
    toastTitleEl.textContent = msg.title;
    toastBodyEl.textContent = msg.body;
    toastBugEl.classList.add("show");
    return;
  }

  toastBugEl.classList.add("swap");
  schedule(() => {
    toastIconEl.textContent = msg.icon;
    toastTitleEl.textContent = msg.title;
    toastBodyEl.textContent = msg.body;
    toastBugEl.classList.remove("swap");
  }, 260);
}

function startSequence() {
  clearAllTimers();
  currentMessageIndex = 0;

  editorCardEl.classList.remove("zoom-out");
  greetingCardEl.classList.remove("active");
  clockBlockEl.classList.remove("focus");
  autocompleteEl.classList.remove("show");
  toastBugEl.classList.remove("show", "swap");

  renderStep(steps[0]);

  for (let sec = 50; sec <= 59; sec++) {
    const offset = (sec - 50) * 1000;
    schedule(() => {
      clockEl.innerHTML = `11:59:${sec} <span class="ampm">PM</span>`;
      if (sec === 59) {
        clockBlockEl.classList.add("focus");
        autocompleteEl.classList.add("show");
      }
    }, offset);
  }

  const stepDelays = [0, 1800, 3800, 5800, 7800, 9600];
  steps.forEach((step, idx) => {
    schedule(() => renderStep(step), stepDelays[idx]);
  });

  schedule(() => {
    editorCardEl.classList.add("zoom-out");
    greetingCardEl.classList.add("active");
  }, 11000);

  const messageInterval = 2200;
  messages.forEach((msg, i) => {
    schedule(() => {
      currentMessageIndex = i;
      setToastMessage(msg, i === 0);
    }, 12400 + i * messageInterval);
  });
}

toastBugEl.addEventListener("click", () => {
  currentMessageIndex = (currentMessageIndex + 1) % messages.length;
  setToastMessage(messages[currentMessageIndex], false);
});

replayBtn.addEventListener("click", startSequence);
startSequence();
