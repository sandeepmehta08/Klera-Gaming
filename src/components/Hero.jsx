import { Link } from "react-router-dom";
import ArcadeScene from "./ArcadeScene";
import AttractScreen from "./AttractScreen";

const Hero = () => (
  <section className="hero relative -mt-px flex overflow-hidden bg-cobalt text-white">
    <div className="page flex flex-col justify-between gap-x-6 gap-y-4 pt-4 lg:flex-row lg:items-end">
      <div className="relative z-10 flex min-w-0 flex-col items-start gap-[clamp(14px,3svh,24px)] lg:flex-[1_1_380px] lg:self-center lg:pb-[8svh]">
        <h1 className="font-display text-[clamp(50px,min(6.9vw,13svh),97px)] leading-[0.8] [text-wrap:balance]">
          Play the arcade games you grew up with
        </h1>
        <p className="max-w-[460px] text-[17px] leading-normal lg:text-xl">
          Pick a game, drop in some coins and play in your browser. New players
          start with 100 coins.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/#games" className="btn-coin">
            Pick a game
          </Link>
          <Link
            to="/store"
            className="btn border-2 border-white bg-cobalt text-white hover:bg-floor"
          >
            Get coins
          </Link>
        </div>
      </div>
      <div className="hero-scene mx-auto min-w-0 lg:mx-0 lg:shrink-0">
        <ArcadeScene alt="Three pixel-art arcade cabinets. A player stands at the red one, and the big pink Klera cabinet is in the middle.">
          <AttractScreen />
        </ArcadeScene>
      </div>
    </div>
  </section>
);

export default Hero;
