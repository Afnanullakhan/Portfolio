import profile from "../../assets/images/profile.jpg";

import { motion } from "framer-motion";
import { MdEmail } from "react-icons/md";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
} from "react-icons/si";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#020617] flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-6xl w-full mx-auto text-center">
        {/* Open To Work */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-slate-900 border border-slate-700"
        >
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

          <p className="text-slate-300">Open To Work</p>
        </motion.div>

        {/* Greeting */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-sky-400 text-2xl"
        >
          👋 Hello, I'm
        </motion.p>

        {/* Name */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-6"
        >
          <span className="block text-7xl md:text-8xl font-black text-white">
            Afnan Ulla Khan
          </span>

          {/* <span className="block mt-2 text-7xl md:text-8xl font-black bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">

          Afnan Ulla Khan

          </span> */}
        </motion.h1>

        {/* Designation */}

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-3xl font-semibold text-slate-300"
        >
          MERN Full-Stack Developer
        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 max-w-3xl mx-auto text-slate-400 leading-9 text-lg"
        >
          Information Science Engineering graduate with internship experience in
          MERN Stack, SQL and Python.
          <br />
          Passionate about building modern, scalable and responsive web
          applications.
        </motion.p>

        {/* Profile Image */}

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 flex justify-center"
        >
          <div className="relative">
            {/* Blue Glow */}

            <div className="absolute inset-0 rounded-full bg-sky-500 blur-3xl opacity-30"></div>

            {/* Floating Image */}

            <motion.img
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              src={profile}
              alt="Profile"
              className="relative
              w-60
              h-60
              md:w-72
              md:h-72
              object-cover
              rounded-full
              border-4
              border-sky-400
              shadow-[0_0_60px_#38bdf8]"
            />
          </div>
        </motion.div>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-5 mt-12"
        >
          <a
            href="/resume.pdf"
            download
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social Icons */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex justify-center gap-6 mt-12"
        >
          <a
            href="https://github.com/Afnanullakhan"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/afnan-ulla-khan-932294255"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:afnanullakhan.001@gmail.com"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300"
          >
            <MdEmail />
          </a>
        </motion.div>

        {/* Tech Stack */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-wrap justify-center gap-4 mt-14"
        >
          <Skill icon={<SiHtml5 />} name="HTML5" />

          <Skill icon={<SiCss />} name="CSS3" />

          <Skill icon={<SiJavascript />} name="JavaScript" />

          <Skill icon={<SiReact />} name="React.js" />

          <Skill icon={<SiNodedotjs />} name="Node.js" />

          <Skill icon={<SiExpress />} name="Express.js" />

          <Skill icon={<SiMongodb />} name="MongoDB" />

          <Skill icon={<SiMysql />} name="SQL" />

          <Skill icon={<SiPython />} name="Python" />
        </motion.div>

        {/* Scroll Down */}

        <motion.div
          animate={{
            y: [0, 12, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
          }}
          className="mt-20 text-slate-500 text-sm"
        >
          Scroll Down
          <div className="text-3xl mt-2">↓</div>
        </motion.div>
      </div>
    </section>
  );
}

function Skill({ icon, name }) {
  return (
    <div
      className="flex items-center gap-2
      px-5
      py-3
      rounded-full
      bg-slate-900
      border
      border-slate-700
      hover:border-sky-400
      hover:bg-slate-800
      transition-all
      duration-300
      cursor-pointer
      hover:scale-105"
    >
      <span className="text-sky-400 text-xl">{icon}</span>

      <span className="text-slate-300">{name}</span>
    </div>
  );
}

export default Hero;
