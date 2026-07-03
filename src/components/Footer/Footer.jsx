import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-800 py-16">

      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-4xl font-bold"
        >

          Thanks for Visiting 👋

        </motion.h2>

        <p className="text-sky-400 text-xl mt-4">

          Afnan Ulla Khan

        </p>

        <p className="text-slate-400 mt-3">

          MERN Full Stack Developer

        </p>

        <p className="max-w-2xl mx-auto mt-6 text-slate-500 leading-8">

          Passionate about building modern,
          responsive and scalable web applications.
          Always eager to learn new technologies and
          contribute to meaningful software solutions.

        </p>

        {/* Divider */}

        <div className="w-full h-px bg-slate-700 my-10"></div>

        {/* Social Icons */}

        <div className="flex justify-center gap-6">

          <a
            href="https://github.com/Afnanullakhan"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300"
          >

            <FaGithub size={22} />

          </a>

          <a
            href="https://www.linkedin.com/in/afnan-ulla-khan-932294255"
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300"
          >

            <FaLinkedin size={22} />

          </a>

          <a
            href="mailto:afnanullakhan.001@gmail.com"
            className="w-14 h-14 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-500 transition-all duration-300"
          >

            <MdEmail size={22} />

          </a>

        </div>

        {/* Divider */}

        <div className="w-full h-px bg-slate-700 my-10"></div>

        {/* Copyright */}

        <p className="text-slate-500">

          © 2026 Afnan Ulla Khan. All Rights Reserved.

        </p>

        <p className="flex justify-center items-center gap-2 text-slate-500 mt-3">

          Built with

          <FaHeart className="text-red-500" />

          using React, JavaScript & Tailwind CSS

        </p>

      </div>

    </footer>
  );
}

export default Footer;