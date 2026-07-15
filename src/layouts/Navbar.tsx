import { FaGithub, FaLinkedin, FaMoon } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="h-16 border-b border-cyan-900/40 bg-[#0B1120]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <h1 className="font-mono text-xl font-bold text-cyan-400">
          &gt; atharv@portfolio:~$
        </h1>

        <div className="flex items-center gap-5 text-cyan-300">
          <button className="transition hover:text-cyan-400">
            <FaGithub size={20} />
          </button>

          <button className="transition hover:text-cyan-400">
            <FaLinkedin size={20} />
          </button>

          <button className="transition hover:text-cyan-400">
            <FaMoon size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;