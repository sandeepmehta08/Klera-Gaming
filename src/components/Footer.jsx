import { FaGithub } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400 py-8">
      {/* Top Section */}
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo Image */}
        <div>
          <img src="/logo.png" alt="Klera Logo" className="h-32 w-auto" />
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap gap-6 text-sm">
          <a
            href="mailto:sandeepmehta2508@gmail.com"
            className="hover:text-white transition"
          >
            Contact
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com/sandeepmehta08/Klera-Gaming"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Klera on GitHub"
            className="text-gray-400 hover:text-white transition text-2xl"
          >
            <FaGithub />
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-6 pt-4">
        <div className="container mx-auto px-6 text-center text-sm">
          <p>
            <span className="text-[#EAB308]">&copy; Klera</span> {year}. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
