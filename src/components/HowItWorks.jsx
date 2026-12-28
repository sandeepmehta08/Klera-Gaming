import { Link } from "react-router-dom";

const steps = [
  {
    figure: "100 coins",
    title: "Sign up and get your first coins",
    body: "Use Google or your email. That is enough for a round of Super Mario or Pac-Man.",
  },
  {
    figure: "80 to 200",
    title: "Spend coins to play",
    body: "Each game has its own price. Coins only leave your wallet when you press play.",
  },
  {
    figure: "80% back",
    title: "Sell coins you don't use",
    body: (
      <>
        Swap spare coins for wallet cash in the{" "}
        <Link to="/store" className="underline">
          store
        </Link>{" "}
        at any time.
      </>
    ),
  },
];

const HowItWorks = () => (
  <section className="flex flex-1 items-center bg-coin">
    <div className="page py-4">
      <h2 className="mb-[clamp(12px,4svh,40px)] font-display text-[44px] md:text-[clamp(44px,9svh,72px)] leading-[0.85]">
        How Klera works
      </h2>
      <div className="grid gap-x-12 gap-y-[clamp(12px,2.4svh,24px)] md:grid-cols-3">
        {steps.map(({ figure, title, body }) => (
          <div
            key={title}
            className="grid grid-cols-[128px_1fr] items-center gap-x-3 md:block"
          >
            <p className="font-display whitespace-nowrap text-[34px] leading-[0.8] md:text-[clamp(48px,9.5svh,82px)]">
              {figure}
            </p>
            <div>
              <h3 className="mb-0.5 text-[17px] font-bold md:mt-1.5 md:text-lg lg:mt-3.5 lg:text-[21px]">
                {title}
              </h3>
              <p className="text-[15px] leading-snug md:text-[17px] lg:leading-normal">
                {body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
