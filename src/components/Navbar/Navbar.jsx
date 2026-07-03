import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];
function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-slate-900/70 border-b border-slate-700">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        {/* Logo */}

        <div className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}favicon.png`}
            alt="AK Logo"
            className="w-10 h-10 rounded-xl"
          />

          <div>
            <h1 className="text-xl font-bold">Afnan Ulla Khan</h1>
            <p className="text-xs text-sky-400">MERN Developer</p>
          </div>
        </div>

        {/* Menu */}

        <ul className="hidden md:flex gap-10 text-lg font-medium">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`relative transition-all duration-300 hover:text-sky-400 ${
                  active === link.id ? "text-sky-400" : "text-white"
                }`}
              >
                {link.name}

                {active === link.id && (
                  <span className="absolute left-0 -bottom-2 w-full h-0.5 bg-sky-400 rounded-full"></span>
                )}
              </a>
            </li>
          ))}
        </ul>
        {/* Mobile Menu Button */}

        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <FaTimes className="text-3xl" />
            ) : (
              <FaBars className="text-3xl" />
            )}
          </button>
        </div>

        {/* Right Side */}

        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://github.com/Afnanullakhan"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="text-2xl hover:text-sky-400 duration-300" />
          </a>

          <a
            href="https://www.linkedin.com/in/afnan-ulla-khan-932294255"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="text-2xl hover:text-sky-400 duration-300" />
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-sky-500 hover:bg-sky-600 px-5 py-2 rounded-lg font-semibold duration-300"
          >
            Resume
          </a>
        </div>
      </nav>
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700">
          <div className="flex flex-col p-6 space-y-5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={`transition duration-300 ${
                  active === link.id
                    ? "text-sky-400"
                    : "text-white hover:text-sky-400"
                }`}
              >
                {link.name}
              </a>
            ))}

            <hr className="border-slate-700" />

            <a
              href="https://github.com/Afnanullakhan"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/afnan-ulla-khan-932294255"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400"
            >
              LinkedIn
            </a>

            <a
              href="/resume.pdf"
              download
              className="bg-sky-500 hover:bg-sky-600 text-center py-3 rounded-xl font-semibold transition duration-300"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
