interface Props {
  value: string;
  onChange: (value: string) => void;
  onEnter: () => void;
  previousCommand: () => void;
  nextCommand: () => void;
  autoComplete: () => void;
}

export default function Input({
  value,
  onChange,
  onEnter,
  previousCommand,
  nextCommand,
  autoComplete,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-cyan-400">{">"}</span>

      <input
        autoFocus
        spellCheck={false}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-transparent outline-none text-white caret-cyan-400"
        onKeyDown={(e) => {
          switch (e.key) {
            case "Enter":
              onEnter();
              break;

            case "ArrowUp":
              e.preventDefault();
              previousCommand();
              break;

            case "ArrowDown":
              e.preventDefault();
              nextCommand();
              break;

            case "Tab":
              e.preventDefault();
              autoComplete();
              break;
          }
        }}
      />
    </div>
  );
}