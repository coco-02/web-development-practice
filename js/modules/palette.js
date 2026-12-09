const DEFAULT_COMMANDS = [
  { label: "Go to Home", hint: "Page", run: () => (location.href = "/") },
  {
    label: "Go to Projects",
    hint: "Page",
    run: () => (location.href = "/projects.html"),
  },
  {
    label: "Go to About",
    hint: "Page",
    run: () => (location.href = "/about.html"),
  },
  {
    label: "Go to Contact",
    hint: "Page",
    run: () => (location.href = "/contact.html"),
  },
  {
    label: "Toggle dark mode",
    hint: "Theme",
    run: () => document.querySelector(".theme-toggle")?.click(),
  },
  {
    label: "Copy page link",
    hint: "Action",
    run: () => navigator.clipboard.writeText(location.href),
  },
  {
    label: "Back to top",
    hint: "Action",
    run: () => scrollTo({ top: 0, behavior: "smooth" }),
  },
];

const fuzzy = (text, query) => {
  let i = 0;
  for (const ch of text) if (ch === query[i]) i++;
  return i === query.length;
};

export class CommandPalette {
  constructor(commands = DEFAULT_COMMANDS) {
    this.commands = commands;
    this.selected = 0;
    this.current = [];

    this.dialog = document.createElement("dialog");
    this.dialog.className = "palette";
    this.dialog.setAttribute("aria-label", "Command palette");
    this.dialog.innerHTML = `
        <input class ="palette-input" type="text" placeholder="Type a command..." aria-label="Search commands" />
        <ul class="palette-list" role="listbox"></ul>
        `;
    document.body.append(this.dialog);

    this.input = this.dialog.querySelector("input");
    this.list = this.dialog.querySelector("ul");

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        this.open();
      }
    });

    document.querySelectorAll("[data-open-palette]").forEach((btn) => {
      btn.addEventListener("click", () => this.open());

      this.input.addEventListener(
        "input",
        () => (this.selected = 0),
        this.render(),
      );
    });
    this.input.addEventListener("keydown", (e) => this.onKey(e));

    this.list.addEventListener("click", (e) => {
      const li = e.target.closest("li[data-index]");
      if (li) this.run(Number(li.dataset.index));
    });

    this.dialog.addEventListener("click", (e) => {
      if (e.target === this.dialog) this.dialog.close();
    });
  }

  open() {
    if (this.dialog.open) return;
    this.input.value = "";
    this.selected = 0;
    this.render();
    this.dialog.showModal();
    this.input.focus();
  }

  render() {
    const query = this.input.value.toLowerCase().trim();
    this.current = this.commands.filter((c) =>
      fuzzy(c.label.toLowerCase(), query),
    );

    if (!this.current.length) {
      const empty = document.createElement("li");
      empty.className = "palette-empty";
      empty.textContent = "No commands found";
      this.list.replaceChildren(empty);
      return;
    }

    this.list.replaceChildren(
      ...this.current.map((cmd, i) => {
        const li = document.createElement("li");
        li.dataset.index = i;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", String(i === this.selected));

        const label = document.createElement("span");
        label.textContent = cmd.label;
        const hint = document.createElement("span");
        hint.className = "hint";
        hint.textContent = cmd.hint;

        li.append(label, hint);
        return li;
      }),
    );
  }

  onKey(e) {
    const total = this.current.length;
    if (!total) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      this.selected = (this.selected - 1 + total) % total;
      this.render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      this.selected = (this.selected - 1 + total) % total;
      this.render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      this.run(this.selected);
    }
  }

  run(index) {
    const cmd = this.current[index];
    if (!cmd) return;
    this.dialog.close();
    cmd.run();
  }
}
