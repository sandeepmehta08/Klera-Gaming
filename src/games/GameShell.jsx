import { Link } from "react-router-dom";

/** The page title, cabinet frame and notes around every game. */
const GameShell = ({ title, note, children }) => (
  <main className="flex flex-1 items-center bg-navy text-white">
    <div className="page py-3">
      <div className="mb-3 flex items-center justify-between gap-x-6">
        <h1 className="font-display text-[clamp(40px,4.4vw,56px)] leading-[0.8]">
          {title}
        </h1>
        <Link
          to="/#games"
          className="btn min-h-[44px] shrink-0 border-2 border-white px-5 hover:bg-cobalt"
        >
          Leave game
        </Link>
      </div>
      <div className="bg-bubble p-2.5 shadow-cabinet lg:p-3">{children}</div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 text-[15px] leading-snug">
        {note}
      </div>
    </div>
  </main>
);

export default GameShell;
