
"use client";

import {
  ChevronRight,
  Terminal,
  X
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
        className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-accent/30 bg-accent/[0.06] px-3 py-2.5 text-sm font-semibold text-accent transition-all duration-300 hover:border-accent hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Terminal size={16} aria-hidden="true" />

        {/* Animated Green Dot */}
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>

        <span>Terminal</span>

        <ChevronRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>


      {/* macOS-style Terminal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="terminal-dialog-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeTerminal();
          }
        }}
        className="m-auto w-[min(92vw,760px)] max-w-none overflow-hidden rounded-2xl border border-white/10 bg-transparent p-0 text-white shadow-2xl backdrop:bg-[#020609]/80 backdrop:backdrop-blur-md"
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101316] shadow-[0_25px_100px_rgba(0,0,0,0.6)]">

          {/* macOS Title Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#1B1E22] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={closeTerminal}
                aria-label="Close terminal"
                className="flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57] transition-opacity hover:opacity-80"
              >
                <X
                  size={8}
                  className="text-[#65120E] opacity-0 transition-opacity hover:opacity-100"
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
              className="flex items-center gap-2 text-xs font-medium text-white/65"
            >
              <Terminal size={14} className="text-accent" />
              <span>ashik — zsh — 80×24</span>
            </div>

            <button
              type="button"
              onClick={closeTerminal}
              aria-label="Close terminal"
              className="rounded-md p-1 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          {/* Terminal Toolbar */}
          <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#15191D] px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              <span className="font-mono text-[10px] tracking-wider text-white/45">
                INTERACTIVE SESSION
              </span>
            </div>

            <span className="font-mono text-[10px] text-white/30">
              ASHIK.DEV
            </span>
          </div>

          {/* Terminal Body */}
          <div className="bg-[#0B0F12] p-5 font-mono text-xs leading-6 sm:p-7 sm:text-[13px]">

            {/* Welcome Message */}
            <div className="mb-6 space-y-1">
              <p className="text-accent">
                Welcome to ASHIK.DEV Terminal
              </p>

              <p className="text-white/45">
                A little command-line tour of my engineering world.
              </p>

              <p className="text-white/35">
                Type <span className="text-accent">{"'help'"}</span> to get started.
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
                    <span className="text-accent">ashik@developer</span>
                    <span className="text-white/35">~</span>
                    <span className="text-white/70">%</span>
                    <span className="break-all text-white">
                      {entry.command}
                    </span>
                  </div>

                  <pre className="whitespace-pre-wrap break-words pl-1 text-[#A8B5C0]">
                    {entry.output}
                  </pre>
                </div>
              ))}
            </div>

            {/* Command Input */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-5"
            >
              <span className="shrink-0 text-accent">
                ashik@developer
              </span>

              <span className="shrink-0 text-white/35">~</span>

              <span className="shrink-0 text-accent">%</span>

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="type a command..."
                aria-label="Enter terminal command"
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/25"
              />

              <span className="h-4 w-1.5 shrink-0 animate-pulse bg-accent" />
            </form>

            {/* Quick Commands */}
            <div className="mt-6 border-t border-white/[0.06] pt-4">
              <p className="mb-3 text-[10px] tracking-wider text-white/35">
                QUICK COMMANDS
              </p>

              <div className="flex flex-wrap gap-2">
                {quickCommands.map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => runCommand(command)}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-white/60 transition-all hover:border-accent/40 hover:bg-accent/[0.08] hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {command}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => runCommand("clear")}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-white/40 transition-all hover:border-red-400/40 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  clear
                </button>
              </div>
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#15191D] px-4 py-3 sm:px-6">
            <span className="font-mono text-[10px] text-white/30">
              zsh · interactive mode
            </span>

            <button
              type="button"
              onClick={closeTerminal}
              className="text-[11px] font-medium text-white/50 transition-colors hover:text-accent"
            >
              Close Terminal
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
