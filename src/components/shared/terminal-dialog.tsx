
"use client";

import {
  ChevronRight,
  Terminal,
  X,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

type TerminalEntry = {
  command: string;
  output: string;
};

const commands: Record<string, string> = {
  help: [
    "Available commands:",
    "",
    "  whoami   — About me",
    "  focus    — Engineering focus areas",
    "  stack    — Technology stack",
    "  about    — My engineering philosophy",
    "  clear    — Clear terminal",
    "  help     — Show available commands",
  ].join("\n"),

  whoami:
    "Md Ashaduzzaman Ashik\nSoftware Developer & Backend Engineer\nBuilding practical digital solutions.",

  focus:
    "01  Backend Engineering\n02  Full-Stack Development\n03  Business Automation",

  stack:
    "Next.js  •  React  •  TypeScript\nNode.js  •  PostgreSQL\nGoogle Apps Script",

  about:
    "I build practical digital solutions, reliable backend systems, and software that solves real-world problems.",
};

const quickCommands = ["help", "whoami", "focus", "stack", "about"];

export function TerminalDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([]);

  function openTerminal() {
    dialogRef.current?.showModal();

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }

  function closeTerminal() {
    dialogRef.current?.close();
    setInput("");
  }

  function runCommand(rawCommand: string) {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output =
      commands[command] ??
      `Command not found: ${command}\nType 'help' to see available commands.`;

    setHistory((previous) => [
      ...previous.slice(-19),
      { command, output },
    ]);

    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  return (
    <>
      {/* Terminal Launcher */}
      <button
        type="button"
        onClick={openTerminal}
        className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/[0.06] px-3 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:border-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Terminal size={16} aria-hidden="true" />

        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>

        <span>Terminal</span>

        <ChevronRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>

      {/* Terminal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="terminal-dialog-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeTerminal();
          }
        }}
        className="m-auto w-[min(92vw,760px)] max-w-none overflow-hidden rounded-2xl border border-border bg-transparent p-0 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-md"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">

          {/* macOS Title Bar */}
          <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={closeTerminal}
                aria-label="Close terminal"
                className="flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57] transition-opacity hover:opacity-80"
              >
                <X
                  size={8}
                  className="text-[#65120E] opacity-0 transition-opacity group-hover:opacity-100"
                />
              </button>

              <span
                className="h-3 w-3 rounded-full bg-[#FEBC2E]"
                aria-hidden="true"
              />

              <span
                className="h-3 w-3 rounded-full bg-[#28C840]"
                aria-hidden="true"
              />
            </div>

            <div
              id="terminal-dialog-title"
              className="flex items-center gap-2 text-xs font-medium text-muted-foreground"
            >
              <Terminal size={14} className="text-primary" />
              <span>ashik — zsh — 80×24</span>
            </div>

            <button
              type="button"
              onClick={closeTerminal}
              aria-label="Close terminal"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X size={16} />
            </button>
          </div>

          {/* Terminal Toolbar */}
          <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
                INTERACTIVE SESSION
              </span>
            </div>

            <span className="font-mono text-[10px] text-muted-foreground/70">
              ASHIK.DEV
            </span>
          </div>

          {/* Terminal Body */}
          <div className="bg-background p-5 font-mono text-xs leading-6 sm:p-7 sm:text-[13px]">

            {/* Welcome Message */}
            <div className="mb-6 space-y-1">
              <p className="text-primary">
                Welcome to ASHIK.DEV Terminal
              </p>

              <p className="text-muted-foreground">
                A little command-line tour of my engineering world.
              </p>

              <p className="text-muted-foreground/80">
                Type <span className="text-primary">{"'help'"}</span> to get started.
              </p>
            </div>

            {/* Command History */}
            <div
              className="max-h-[320px] space-y-5 overflow-y-auto pr-2"
              aria-live="polite"
              aria-relevant="additions"
            >
              {history.map((entry, index) => (
                <div key={`${entry.command}-${index}`} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-primary">ashik@developer</span>
                    <span className="text-muted-foreground/70">~</span>
                    <span className="text-muted-foreground">%</span>
                    <span className="break-all text-foreground">
                      {entry.command}
                    </span>
                  </div>

                  <pre className="whitespace-pre-wrap break-words pl-1 text-muted-foreground">
                    {entry.output}
                  </pre>
                </div>
              ))}
            </div>

            {/* Command Input */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 flex items-center gap-2 border-t border-border pt-5"
            >
              <span className="shrink-0 text-primary">
                ashik@developer
              </span>

              <span className="shrink-0 text-muted-foreground/70">~</span>

              <span className="shrink-0 text-primary">%</span>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="type a command..."
                aria-label="Enter terminal command"
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/50"
              />

              <span className="h-4 w-1.5 shrink-0 animate-pulse bg-primary" />
            </form>

            {/* Quick Commands */}
            <div className="mt-6 border-t border-border pt-4">
              <p className="mb-3 text-[10px] tracking-wider text-muted-foreground">
                QUICK COMMANDS
              </p>

              <div className="flex flex-wrap gap-2">
                {quickCommands.map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => runCommand(command)}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 text-[10px] text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {command}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => runCommand("clear")}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-[10px] text-muted-foreground transition-all hover:border-destructive/40 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  clear
                </button>
              </div>
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="flex items-center justify-between border-t border-border bg-surface px-4 py-3 sm:px-6">
            <span className="font-mono text-[10px] text-muted-foreground">
              zsh · interactive mode
            </span>

            <button
              type="button"
              onClick={closeTerminal}
              className="text-[11px] font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Close Terminal
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
