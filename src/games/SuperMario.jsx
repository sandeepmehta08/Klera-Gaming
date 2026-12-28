import GameEmbed from "./GameEmbed";

const Mario = () => (
  <GameEmbed
    slug="supermario"
    src="https://www.retrogames.cc/embed/43686-vs-super-mario-bros.html"
    title="Super Mario"
    howToStart={
      <>
        At &ldquo;Insert coin&rdquo;, press <strong>Right Shift</strong>, then{" "}
        <strong>Enter</strong>.
      </>
    }
  />
);

export default Mario;
