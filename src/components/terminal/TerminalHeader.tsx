export default function TerminalHeader() {
  return (
    <div className="flex items-center justify-between h-14 px-6 border-b border-[#1f2937] bg-[#0d1117] rounded-t-3xl">

      <div className="flex gap-2">

        <div className="w-3 h-3 rounded-full bg-red-500"></div>

        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>

        <div className="w-3 h-3 rounded-full bg-green-500"></div>

      </div>

      <span className="text-cyan-400 font-mono text-sm">

        atharv@portfolio

      </span>

      <div className="w-10"></div>

    </div>
  );
}