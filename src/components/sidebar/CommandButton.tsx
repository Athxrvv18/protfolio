interface Props {
  title: string;
  onClick: () => void;
}

export default function CommandButton({
  title,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="
      h-14
      rounded-md
      border
      border-cyan-500/20
      bg-[#111827]
      text-cyan-400
      font-semibold
      text-sm
      transition-all
      duration-300
      hover:bg-cyan-400
      hover:text-black
      hover:scale-105
      hover:shadow-[0_0_20px_rgba(34,211,238,.45)]
      "
    >
      {title}
    </button>
  );
}