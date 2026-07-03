import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaAward,
  FaCode,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="text-sky-400 text-lg">
            Know More
          </p>

          <h2 className="text-5xl font-bold mt-3">
            About Me
          </h2>

        </motion.div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-2 gap-16 mt-20 items-center">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <div className="bg-slate-900 rounded-3xl p-12 border border-slate-700">

              <FaLaptopCode
                className="text-7xl text-sky-400"
              />

              <h3 className="text-3xl font-bold mt-8">

                Full Stack Developer

              </h3>

              <p className="mt-6 text-slate-400 leading-8">

                I am a recent Information Science Engineering graduate
                passionate about developing responsive,
                scalable and user-friendly web applications.

                <br /><br />

                I enjoy solving real-world problems
                and continuously improving my technical skills
                through projects and internships.

              </p>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            <div className="grid sm:grid-cols-2 gap-6">

              <Card
                icon={<FaLaptopCode />}
                title="Internships"
                text="MERN Full-Stack Developer"
              />

              <Card
                icon={<FaAward />}
                title="Achievement"
                text="Best Paper Award"
              />

              <Card
                icon={<FaUserGraduate />}
                title="Education"
                text="B.E ISE Graduate"
              />

              <Card
                icon={<FaCode />}
                title="Projects"
                text="5+ Completed"
              />

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

function Card({ icon, title, text }) {
  return (
    <div
      className="bg-slate-900
      border
      border-slate-700
      rounded-2xl
      p-8
      hover:border-sky-400
      hover:-translate-y-2
      transition-all
      duration-300"
    >

      <div className="text-sky-400 text-5xl">

        {icon}

      </div>

      <h3 className="mt-6 text-2xl font-bold">

        {title}

      </h3>

      <p className="mt-3 text-slate-400">

        {text}

      </p>

    </div>
  );
}

export default About;