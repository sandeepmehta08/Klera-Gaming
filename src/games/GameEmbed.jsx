import { useEffect, useState } from "react";

const SLOW_LOAD_NOTICE_MS = 15000;

const GameEmbed = ({ src, title }) => {
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [showSlowNotice, setShowSlowNotice] = useState(false);

  useEffect(() => {
    setFrameLoaded(false);
    setShowSlowNotice(false);
    const timer = setTimeout(() => setShowSlowNotice(true), SLOW_LOAD_NOTICE_MS);
    return () => clearTimeout(timer);
  }, [src]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-4xl">
        <div className="relative rounded-lg overflow-hidden shadow-xl bg-gray-900">
          {!frameLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10 px-6 text-center">
              <div className="h-10 w-10 border-4 border-gray-600 border-t-yellow-400 rounded-full animate-spin" />
              <p className="text-gray-300 text-sm">Connecting to {title}…</p>
            </div>
          )}
          <iframe
            src={src}
            title={title}
            className="w-full h-screen border-0"
            allowFullScreen
            onLoad={() => setFrameLoaded(true)}
          ></iframe>
        </div>
        <div className="mt-3 text-center text-sm text-gray-400 px-4">
          <p>
            This game streams from an external retro-gaming service, not from
            Klera&apos;s own servers — after clicking <strong>Play Now</strong>{" "}
            inside the frame above, the progress bar can take{" "}
            <strong>20–60 seconds</strong> on first load. This is normal.
          </p>
          {showSlowNotice && (
            <p className="mt-2">
              Still stuck?{" "}
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 underline"
              >
                Open the game directly in a new tab
              </a>{" "}
              instead.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameEmbed;
