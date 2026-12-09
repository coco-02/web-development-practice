const output = document.querySelector("#terminal-output");
const form = document.querySelector("#terminal-form");
const input = document.querySelector("#terminal-cmd");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Example values: change these to your own
const SKILLS = {
  HTML: 85,
  CSS: 75,
  PHP: 80,
  JavaScript: 50,
  Python: 40,
  Java: 20,
};

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  about      who I am",
    "  skills     what I know so far",
    "  projects   open the projects page",
    "  theme      toggle light/dark",
    "  date       today's date",
    "  clear      clear the screen",
  ],
  about: () => [
    "Software Development student (SQA HNC).",
    "Background in PHP, Symfony and OOP.",
    "Currently learning JavaScript, Python, Java and mobile development.",
  ],
  skills: () =>
    Object.entries(SKILLS).map(
      ([name, level]) =>
        `${name.padEnd(11)} ${"█".repeat(Math.round(level / 5)).padEnd(20, "░")} ${level}%`,
    ),
  projects: () => {
    setTimeout(() => (location.href = "/projects.html"), 700);
    return ["Opening projects…"];
  },
  theme: () => {
    document.querySelector(".theme-toggle")?.click();
    return ["Theme toggled."];
  },
  date: () => [new Date().toLocaleString("en-GB")],
  clear: () => {
    output.replaceChildren();
    return [];
  },
  sudo: () => ["Nice try. This incident will be reported. 🙃"],
};

// Prints lines one character at a time, like a real terminal
async function print(lines, className = "") {
  for (const line of lines) {
    const p = document.createElement("p");
    if (className) p.className = className;
    output.append(p);

    if (reduce) {
      p.textContent = line;
    } else {
      for (const ch of line) {
        p.textContent += ch;
        await sleep(6);
      }
    }
    output.scrollTop = output.scrollHeight;
  }
}

const history = [];
let historyIndex = 0;
let busy = false;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (busy) return;

  const raw = input.value.trim();
  input.value = "";

  const echo = document.createElement("p");
  echo.className = "cmd";
  echo.textContent = `$ ${raw}`;
  output.append(echo);
  output.scrollTop = output.scrollHeight;
  if (!raw) return;

  history.push(raw);
  historyIndex = history.length;

  busy = true;
  const command = COMMANDS[raw.toLowerCase()];
  if (command) await print(command());
  else await print([`command not found: ${raw} (type 'help')`], "err");
  busy = false;
});

input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && historyIndex > 0) {
    e.preventDefault();
    input.value = history[--historyIndex];
  }

  if (e.key === "ArrowDown") {
    e.preventDefault();
    historyIndex = Math.min(historyIndex + 1, history.length);
    input.value = history[historyIndex] ?? "";
  }

  // Tab completes a partly typed command (an empty Tab still moves focus normally)
  if (e.key === "Tab" && input.value) {
    const match = Object.keys(COMMANDS).find((c) =>
      c.startsWith(input.value.toLowerCase()),
    );
    if (match) {
      e.preventDefault();
      input.value = match;
    }
  }
});

// Clicking anywhere on the terminal focuses the input
document
  .querySelector(".terminal")
  .addEventListener("click", () => input.focus());

print(["Welcome! Type 'help' to get started."]);
