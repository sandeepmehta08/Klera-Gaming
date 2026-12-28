/** The three cabinets. `children` is drawn on the middle cabinet's screen. */
const ArcadeScene = ({ alt = "", children }) => (
  <div className="relative">
    <div
      aria-hidden="true"
      className="absolute bottom-0 left-[-100vw] right-[-100vw] h-[18.4%] bg-floor"
    />
    <img
      src="/art/hero.png"
      alt={alt}
      width="1320"
      height="960"
      className="pixel relative block h-auto w-full"
    />
    <div className="absolute left-[37.6%] top-[20%] h-[27%] w-[24.8%]">
      {children}
    </div>
  </div>
);

export default ArcadeScene;
