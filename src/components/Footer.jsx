import { FEEDBACK_LINK } from "../data/links";

const linkClass = "flex min-h-[44px] items-center underline hover:text-coin";

const Footer = () => (
  <footer className="bg-ink text-[15px] text-white">
    <div className="page flex min-h-[44px] items-center justify-between gap-x-8">
      <p className="hidden text-mist lg:block">
        Klera is in test mode. No real money is charged or paid out.
      </p>
      <div className="flex gap-x-6">
        <a
          href={FEEDBACK_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Feedback
        </a>
        <a href="mailto:sandeepmehta2508.connect@gmail.com" className={linkClass}>
          Contact
        </a>
        <a
          href="https://github.com/sandeepmehta08/Klera-Gaming"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub
        </a>
      </div>
      <p className="text-mist">&copy; {new Date().getFullYear()} Klera</p>
    </div>
  </footer>
);

export default Footer;
