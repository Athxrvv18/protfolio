import CommandButton from "./CommandButton";

const commands = [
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
  "help",
  "clear",
  "theme",
];

interface Props {
  execute: (command: string) => void;
}

export default function CommandPanel({ execute }: Props) {
  return (
    <div className="h-[530px]">
      <div className="grid grid-cols-2 gap-3">
        {commands.map((command) => (
          <CommandButton
            key={command}
            title={command}
            onClick={() => execute(command)}
          />
        ))}
      </div>
    </div>
  );
}