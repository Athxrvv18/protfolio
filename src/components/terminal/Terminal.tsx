import { useEffect, useRef } from "react";
import TerminalHeader from "./TerminalHeader";
import Input from "./Input";
import Output from "./Output";
import type { TerminalHistory } from "../../types/terminal";

interface TerminalProps {
  terminal: {
    history: TerminalHistory[];
    input: string;
    setInput: (value: string) => void;
    runCommand: (command?: string) => void;
    previousCommand: () => void;
    nextCommand: () => void;
    autoComplete: () => void;
  };
}

export default function Terminal({ terminal }: TerminalProps) {
  const {
    history,
    input,
    setInput,
    runCommand,
    previousCommand,
    nextCommand,
    autoComplete,
  } = terminal;

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [history]);

  return (
    <div className="h-[530px] rounded-3xl overflow-hidden border border-cyan-500/20 bg-[#111827] shadow-[0_0_40px_rgba(0,255,170,.08)]">
      <TerminalHeader />

      <div
        ref={scrollRef}
        className="h-[470px] overflow-y-auto p-8 font-mono"
      >
        {history.map((line) => (
          <div key={line.id} className="mb-4">
            <Output text={line.text} />
          </div>
        ))}

        <Input
          value={input}
          onChange={setInput}
          onEnter={() => runCommand()}
          previousCommand={previousCommand}
          nextCommand={nextCommand}
          autoComplete={autoComplete}
        />
      </div>
    </div>
  );
}