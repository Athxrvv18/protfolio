import { useState } from "react";
import type { TerminalHistory } from "../types/terminal";
import { executeCommand } from "../utils/executeCommand";

const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "iot",
  "experience",
  "education",
  "certificates",
  "resume",
  "github",
  "linkedin",
  "contact",
  "clear",
  "theme",
];

export default function useTerminal() {
  const [history, setHistory] = useState<TerminalHistory[]>([
    {
      id: 1,
      type: "output",
      text:
        "Welcome to Atharv's Portfolio Terminal.\n\nType 'help' to see available commands.",
    },
  ]);

  const [input, setInput] = useState("");

  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const runCommand = (command?: string) => {
    const cmd = (command ?? input).trim();

    if (!cmd) return;

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    const result = executeCommand(cmd);

    if (result === "__CLEAR__") {
      setHistory([]);
      setInput("");
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: "input",
        text: `> ${cmd}`,
      },
      {
        id: Date.now() + 1,
        type: "output",
        text: result,
      },
    ]);

    if (!command) setInput("");
  };

  const previousCommand = () => {
    if (!commandHistory.length) return;

    const index =
      historyIndex === -1
        ? commandHistory.length - 1
        : Math.max(historyIndex - 1, 0);

    setHistoryIndex(index);
    setInput(commandHistory[index]);
  };

  const nextCommand = () => {
    if (!commandHistory.length) return;

    if (historyIndex === -1) return;

    const index = historyIndex + 1;

    if (index >= commandHistory.length) {
      setHistoryIndex(-1);
      setInput("");
      return;
    }

    setHistoryIndex(index);
    setInput(commandHistory[index]);
  };

  const autoComplete = () => {
    if (!input.trim()) return;

    const matches = COMMANDS.filter((c) =>
      c.startsWith(input.toLowerCase())
    );

    if (matches.length === 1) {
      setInput(matches[0]);
    }
  };

  return {
    history,
    input,
    setInput,
    runCommand,
    previousCommand,
    nextCommand,
    autoComplete,
  };
}