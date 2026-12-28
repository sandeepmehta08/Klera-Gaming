import { FEEDBACK_LINK } from "../data/links";

const Feedback = () => (
  <section className="bg-bubble">
    <div className="page flex flex-wrap items-center justify-between gap-x-12 gap-y-3 py-[clamp(14px,3.5svh,40px)]">
      <div className="min-w-0">
        <h2 className="mb-1 font-display text-[clamp(34px,6svh,56px)] leading-[0.9]">
          What should we fix next?
        </h2>
        <p className="text-[15px] leading-snug md:text-[17px]">
          Tell us what got stuck, felt confusing, or what you want to play.
        </p>
      </div>
      <a
        href={FEEDBACK_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="btn min-h-[48px] bg-ink text-white hover:bg-navy lg:min-h-[56px]"
      >
        Give feedback
      </a>
    </div>
  </section>
);

export default Feedback;
