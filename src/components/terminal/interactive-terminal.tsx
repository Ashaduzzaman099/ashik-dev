
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

type TerminalLine = {
  command: string;
  output: string;
};

const commandResponses: Record<string, string> = {
  help: [
    "Available commands:",
    "about     — Learn about the developer",
    "skills    — Explore technical skills",
    "projects  — View selected projects",
    "contact   — Find contact information",
    "clear     — Clear the terminal",
  ].join("\n"),

  about: [
    "Md Ashaduzzaman Ashik",
    "Software Developer | Backend Engineer | IT Systems Problem Solver",
    "",
    "BSc in Computer Science & Engineering.",
    "Interested in building practical digital solutions,",
    "reliable backend systems, and business automation tools.",
  ].join("\n"),

  skills: [
    "Technical Arsenal",
    "",
    "Frontend: HTML, CSS, JavaScript, React, Next.js, TypeScript",
    "Backend: Node.js, Express.js, REST APIs",
    "Database: PostgreSQL, SQL",
    "Tools: Git, GitHub, VS Code",
    "Deployment: Vercel",
    "Automation: Google Apps Script, Google Sheets",
    "",
    "Some technologies are still in the learning stage.",
  ].join("\n"),

  projects: [
    "Selected Engineering Projects",
    "",
    "01. EventHive — Backend API",
    "    /projects/eventhive",
    "02. Stock Management System",
    "    /projects/stock-management",
    "03. Invoice Generator",
    "    /projects/invoice-generator",
  ].join("\n"),

  contact: [
    "Let's build something meaningful.",
    "",
    "Navigate to the Contact section using the link below.",
  ].join("\n"),
};

const quickCommands = ["help", "about", "skills", "projects", "contact"];

export function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      command: "system",
      output:
        "Welcome to ASHIK.DEV terminal.\nType 'help' to explore available commands.",
    },
  ]);

  function runCommand(rawCommand: string) {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output =
      commandResponses[command] ??
      `Command not found: ${command}\nType 'help' to see available commands.`;

    setHistory((current) => [
      ...current,
      { command, output },
    ]);

    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  return (
    <section
      aria-labelledby="terminal-heading"
      className="mt-16"
    >
      <div className="mb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Interactive Experience
        </p>

        <h3
          id="terminal-heading"
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Explore the Terminal
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
          A small command-line experience to explore my
          background, technical interests, and projects.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          </div>

          <span className="font-mono text-xs text-muted-foreground">
            ashik.dev — terminal
          </span>

          <span className="text-xs text-primary">● Ready</span>
        </div>

        {/* Terminal History */}
        <div
          aria-live="polite"
          aria-relevant="additions"
          role="log"
          className="max-h-80 min-h-52 space-y-4 overflow-y-auto bg-background p-4 font-mono text-sm"
        >
          {history.map((line, index) => (
            <div key={`${index}-${line.command}`}>
              {line.command !== "system" && (
                <p className="mb-2 text-primary">
                  <span className="text-muted-foreground">
                    visitor@ashik.dev:~$
                  </span>{" "}
                  {line.command}
                </p>
              )}

              <pre className="whitespace-pre-wrap break-words font-mono text-foreground">
                {line.output}
              </pre>
            </div>
          ))}
        </div>

        {/* Terminal Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-t border-border bg-surface px-4 py-4"
        >
          <label
            htmlFor="terminal-command"
            className="shrink-0 font-mono text-sm text-primary"
          >
            $
          </label>

          <input
            id="terminal-command"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type a command..."
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />

          {/* Animated Cursor */}
          <span
            className="terminal-cursor shrink-0"
            aria-hidden="true"
          />

          <button
            type="submit"
            className="rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Run
          </button>
        </form>
      </div>

      {/* Quick Commands */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs text-muted-foreground">
          Try:
        </span>

        {quickCommands.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => runCommand(command)}
            className="rounded-md border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {command}
          </button>
        ))}
      </div>

      {/* Regular Navigation */}
      <div className="mt-6 rounded-xl border border-border/70 bg-surface p-4">
        <p className="text-sm font-medium text-foreground">
          Prefer regular navigation?
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          You can explore the portfolio without using the terminal.
        </p>

        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <Link
            href="/#projects"
            className="text-primary underline-offset-4 hover:underline"
          >
            View Projects
          </Link>

          <Link
            href="/#contact"
            className="text-primary underline-offset-4 hover:underline"
          >
            Contact
          </Link>

          <Link
            href="/projects/eventhive"
            className="text-primary underline-offset-4 hover:underline"
          >
            EventHive Case Study
          </Link>
        </div>
      </div>
    </section>
  );
}
