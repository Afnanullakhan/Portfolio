import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "Bachelor of Engineering",
    specialization: "Information Science and Engineering",
    institute: "KNS Institute of Technology",
    location: "Bengaluru, Karnataka",
    duration: "Sep 2022 – Aug 2026",
    score: "Percentage - 92%"
  },
  {
    degree: "Higher Secondary School (PCMC)",
    specialization: "",
    institute: "ST. JOSEPH INDIAN COMPOSITE PU COLLEGE",
    location: "Bengaluru, Karnataka",
    duration: "Aug 2020 – Apr 2022",
    score: "Percentage - 75.66%"
  },
  {
    degree: "Secondary School",
    specialization: "",
    institute: "DANIYAL MODERN SCHOOL",
    location: "Bengaluru, Karnataka",
    duration: "",
    score: "Percentage - 81.35%"
  }
];

function Education() {

  return (

<section
id="education"
className="py-28 bg-[#020617]"
>

<div className="max-w-6xl mx-auto px-6">

<div className="text-center">

<p className="text-sky-400 text-lg">

Academic Journey

</p>

<h2 className="text-5xl font-bold mt-3">

Education

</h2>

<div className="w-24 h-1 bg-sky-400 rounded-full mx-auto mt-5"></div>

</div>

        {/* Education Timeline */}

        <div className="relative mt-20">

          {/* Vertical Line */}

          <div className="absolute left-6 top-0 h-full w-1 bg-slate-700"></div>

          {education.map((edu, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="relative pl-20 pb-14"
            >

              {/* Timeline Circle */}

              <div
                className="
                absolute
                left-0
                w-12
                h-12
                rounded-full
                bg-sky-500
                flex
                items-center
                justify-center
                text-white
                shadow-lg
                shadow-sky-500/40
                "
              >

                <FaGraduationCap />

              </div>

              {/* Card */}

              <div
                className="
                bg-slate-900
                border
                border-slate-700
                rounded-3xl
                p-8
                hover:border-sky-400
                hover:-translate-y-2
                hover:shadow-[0_0_35px_rgba(56,189,248,.20)]
                transition-all
                duration-300
                "
              >

                <h3 className="text-2xl font-bold">

                  {edu.degree}

                </h3>

                {edu.specialization && (

                  <p className="text-sky-400 mt-2 text-lg">

                    {edu.specialization}

                  </p>

                )}

                <p className="text-slate-300 mt-4">

                  {edu.institute}

                </p>

                <p className="text-slate-500">

                  📍 {edu.location}

                </p>

                {edu.duration && (

                  <p className="text-slate-400 mt-4">

                    📅 {edu.duration}

                  </p>

                )}

                <p className="text-green-400 mt-4 font-semibold">

                  🎓 {edu.score}

                </p>

              </div>

            </motion.div>

          ))}

        </div>

              </div>

    </section>

  );

}

export default Education;