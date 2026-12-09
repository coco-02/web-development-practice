// Example projects: replace these with your own
const PROJECTS = [
  {
    id: "portfolio",
    title: "Portfolio site",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript", "Vite"],
    summary: "This site: modern CSS and vanilla JS modules.",
    details:
      "Multi-page site with view transitions, a command palette, a canvas hero and an interactive terminal.",
  },
  {
    id: "discord-bot",
    title: "Discord bot",
    category: "python",
    tech: ["Python", "discord.py", "PostgreSQL"],
    summary: "Moderation, tickets and application tracking.",
    details:
      "A utility and moderation bot with a database behind it for tickets and applications.",
  },
  {
    id: "todo",
    title: "To-do app",
    category: "web",
    tech: ["JavaScript", "localStorage"],
    summary: "Add, complete and delete tasks that persist.",
    details:
      "A small app for practising DOM manipulation and saving data in the browser.",
  },
  {
    id: "desktop-app",
    title: "Desktop app",
    category: "python",
    tech: ["Python", "JavaScript"],
    summary: "A desktop app built to learn Python and JS.",
    details:
      "A pre-course project for getting comfortable with both languages.",
  },
  {
    id: "bank",
    title: "Bank account model",
    category: "java",
    tech: ["Java", "OOP"],
    summary: "Classes, inheritance and encapsulation.",
    details:
      "Models accounts, deposits and withdrawals to practise object-oriented design.",
  },
];

const grid = document.querySelector("#project-grid");
const search = document.querySelector("#project-search");
const count = document.querySelector("#project-count");
const filterBar = document.querySelector(".filter-bar");
const modal = document.querySelector("#project-modal");
let filter = "all";

const matches = (p) => {
  const q = search.value.toLowerCase().trim();
  const text = [p.title, p.summary, ...p.tech].join(" ").toLowerCase();
  return (filter === "all" || p.category === filter) && text.includes(q);
};

function fillTechList(list, tech) {
  list.replaceChildren(
    ...tech.map((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      return li;
    }),
  );
}

// Build each card with textContent (safer than putting data into innerHTML)
function makeCard(p) {
  const li = document.createElement("li");
  li.className = "card tilt project-card";
  li.style.viewTransitionName = `project-${p.id}`; // lets each card glide to its new position

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = p.category;

  const h3 = document.createElement("h3");
  h3.textContent = p.title;

  const summary = document.createElement("p");
  summary.textContent = p.summary;

  const tech = document.createElement("ul");
  tech.className = "tech";
  fillTechList(tech, p.tech);

  const button = document.createElement("button");
  button.className = "link-btn";
  button.type = "button";
  button.textContent = "View details →";
  button.addEventListener("click", () => openModal(p));

  li.append(tag, h3, summary, tech, button);
  return li;
}

function render(animate = true) {
  const list = PROJECTS.filter(matches);

  const update = () => {
    grid.replaceChildren(...list.map(makeCard));
    count.textContent = list.length
      ? `${list.length} project${list.length === 1 ? "" : "s"}`
      : "No projects match your search.";
  };

  if (!animate || !document.startViewTransition) return update();

  document.documentElement.classList.add("filtering");
  document
    .startViewTransition(update)
    .finished.finally(() =>
      document.documentElement.classList.remove("filtering"),
    );
}

function openModal(p) {
  modal.querySelector(".tag").textContent = p.category;
  modal.querySelector("#modal-title").textContent = p.title;
  modal.querySelector(".modal-details").textContent = p.details;
  fillTechList(modal.querySelector(".tech"), p.tech);
  modal.showModal();
}

// Close on the ✕ button or a click on the backdrop
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest("[data-close]")) modal.close();
});

filterBar.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-filter]");
  if (!chip) return;

  filter = chip.dataset.filter;
  filterBar.querySelectorAll("[data-filter]").forEach((c) => {
    c.classList.toggle("is-active", c === chip);
    c.setAttribute("aria-pressed", String(c === chip));
  });
  render();
});

search.addEventListener("input", () => render());

render(false);
