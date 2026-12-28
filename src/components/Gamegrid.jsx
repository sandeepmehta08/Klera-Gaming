import { useState } from "react";
import { games } from "../data/games";
import CoinAmount from "./CoinAmount";
import PlayDialog from "./PlayDialog";

const Gamegrid = () => {
  const [picked, setPicked] = useState(null);

  return (
    <section
      id="games"
      className="flex min-h-svh items-center bg-white [--view:100svh]"
    >
      <div className="page py-3 sm:py-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-8 sm:mb-4">
          <h2 className="font-display text-[44px] leading-[0.9] lg:text-[56px]">
            Choose your game
          </h2>
          <p className="hidden sm:block">
            One payment per play. You see the cost before you start.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-5">
          {games.map((game) => (
            <li key={game.slug}>
              <button
                type="button"
                onClick={() => setPicked(game)}
                className="block w-full border-4 border-ink bg-ink text-left text-white transition-transform duration-150 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <img
                  src={game.art}
                  alt=""
                  width="960"
                  height="720"
                  className="pixel game-art block w-full object-cover"
                />
                <span className="flex h-[46px] items-center justify-between gap-2 px-2 sm:px-4">
                  <span className="font-display text-[23px] leading-none lg:text-[31px]">
                    {game.name}
                  </span>
                  <CoinAmount className="text-[23px] text-coin lg:text-[29px]">
                    {game.cost}
                    <span className="sr-only font-sans text-base font-medium lg:not-sr-only">
                      coins
                    </span>
                  </CoinAmount>
                </span>
                <span
                  aria-hidden="true"
                  className="-mx-1 -mb-1 block h-2"
                  style={{ backgroundColor: game.colour }}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {picked && <PlayDialog game={picked} onClose={() => setPicked(null)} />}
    </section>
  );
};

export default Gamegrid;
