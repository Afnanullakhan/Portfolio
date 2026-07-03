import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    title: "MERN Full Stack Intern",
    company: "Dhee Coding Lab Pvt Ltd, Bengaluru, Karnataka",
    duration: "Feb 2026 – Present",
    description: [
      "Developed end-to-end full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Built responsive and dynamic user interfaces with React.js using component-based architecture.",
      "Designed and developed RESTful APIs with Node.js and Express.js, implementing authentication, authorization, and data validation.",
      "Managed MongoDB databases, designed efficient schemas, and optimized queries for improved performance."
    ]
  },
  {
    title: "Front End Web Developer Intern",
    company: "Edunet Foundation (AICTE), Bangalore, India • Remote",
    duration: "Aug 2025 – Sep 2025",
    description: [
      "Successfully completed a 6-week Front End Web Development internship.",
      "Developed responsive web applications using HTML, CSS, JavaScript, and React.",
      "Worked on real-world frontend development tasks under the AICTE–Edunet Foundation program.",
      "Strengthened problem-solving, teamwork, and software development skills."
    ]
  }
];

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-slate-950"
    >
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="text-sky-400">
            My Journey
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Experience
          </h2>

        </div>

        <div className="relative">

          {/* Timeline */}

          <div className="absolute left-6 top-0 h-full w-1 bg-slate-700"></div>

          {experiences.map((exp, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: .6 }}
              viewport={{ once: true }}
              className="relative pl-20 pb-16"
            >

              {/* Circle */}

              <div
                className="absolute left-0
                w-12
                h-12
                rounded-full
                bg-sky-500
                flex
                items-center
                justify-center"
              >

                <FaBriefcase />

              </div>

              {/* Card */}

              <div
                className="bg-slate-900
                border
                border-slate-700
                rounded-2xl
                p-8
                hover:border-sky-400
                transition-all"
              >

                <h3 className="text-2xl font-bold">

                  {exp.title}

                </h3>

                <p className="text-sky-400 mt-2">

                  {exp.company}

                </p>

               <p className="text-slate-500 mt-2">
  {exp.duration}
</p>

<div className="flex flex-wrap gap-2 mt-4">
  {exp.title.includes("MERN") ? (
    <>
      <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-sm">React</span>
      <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">Node.js</span>
      <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm">Express</span>
      <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm">MongoDB</span>
    </>
  ) : (
    <>
      <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-sm">HTML</span>
      <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm">CSS</span>
      <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm">JavaScript</span>
      <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm">React</span>
    </>
  )}
</div>

                <ul className="mt-5 space-y-3 text-slate-400">
  {exp.description.map((point, i) => (
    <li key={i} className="flex items-start gap-3">
      <span className="text-sky-400 mt-1">▹</span>
      <span>{point}</span>
    </li>
  ))}
</ul>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;