import Navbar from "./Navbar";
import Footer from "./Footer";
import Terminal from "../components/terminal/Terminal";
import CommandPanel from "../components/sidebar/CommandPanel";
import useTerminal from "../hooks/useTerminal";

export default function MainLayout() {
  const terminal = useTerminal();

  return (
    <div className="min-h-screen bg-[#071426] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-[1100px] grid grid-cols-[730px_280px] gap-8">
          <Terminal terminal={terminal} />

          <CommandPanel
            onCommand={(command) => terminal.runCommand(command)}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}