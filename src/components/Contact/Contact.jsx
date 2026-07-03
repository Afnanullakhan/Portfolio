import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

function Contact() {

  return (

<section
id="contact"
className="py-28 bg-slate-950"
>

<div className="max-w-5xl mx-auto px-6">

<div className="text-center">

<p className="text-sky-400 text-lg">

Let's Connect

</p>

<h2 className="text-5xl font-bold mt-3">

Get In Touch

</h2>

<p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-8">

I'm currently looking for MERN Full Stack Developer opportunities.
Whether you have a job opportunity, internship, or project idea,
I'd love to hear from you.

</p>

<div className="w-24 h-1 bg-sky-400 rounded-full mx-auto mt-6"></div>

</div>

        {/* Contact Card */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-slate-900 border border-slate-700 rounded-3xl p-10 hover:border-sky-400 transition-all duration-300"
        >

          {/* Email */}

          <div className="flex items-center gap-5 border-b border-slate-700 pb-6">

            <div className="w-14 h-14 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 text-2xl">

              <MdEmail />

            </div>

            <div>

              <h3 className="text-xl font-semibold">

                Email

              </h3>

              <a
                href="mailto:afnanullakhan.001@gmail.com"
                className="text-slate-400 hover:text-sky-400 transition"
              >

                afnanullakhan.001@gmail.com

              </a>

            </div>

          </div>

          {/* Phone */}

          <div className="flex items-center gap-5 border-b border-slate-700 py-6">

            <div className="w-14 h-14 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 text-2xl">

              <FaPhoneAlt />

            </div>

            <div>

              <h3 className="text-xl font-semibold">

                Phone

              </h3>

              <a
                href="tel:+91XXXXXXXXXX"
                className="text-slate-400 hover:text-sky-400 transition"
              >

                +91 84318 46988

              </a>

            </div>

          </div>

          {/* Location */}

          <div className="flex items-center gap-5 border-b border-slate-700 py-6">

            <div className="w-14 h-14 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400 text-2xl">

              <FaMapMarkerAlt />

            </div>

            <div>

              <h3 className="text-xl font-semibold">

                Location

              </h3>

              <p className="text-slate-400">

                Bengaluru, Karnataka, India

              </p>

            </div>

          </div>

          {/* Social Links */}

          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <a
              href="https://github.com/Afnanullakhan"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-slate-800 hover:bg-sky-500 px-6 py-4 rounded-xl transition-all duration-300"
            >

              <FaGithub />

              GitHub

            </a>

            <a
              href="https://www.linkedin.com/in/afnan-ulla-khan-932294255"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-slate-800 hover:bg-sky-500 px-6 py-4 rounded-xl transition-all duration-300"
            >

              <FaLinkedin />

              LinkedIn

            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-3 bg-sky-500 hover:bg-sky-600 px-6 py-4 rounded-xl font-semibold transition-all duration-300"
            >

              <FaDownload />

              Download Resume

            </a>

          </div>

        </motion.div>

              </div>

    </section>

  );

}

export default Contact;