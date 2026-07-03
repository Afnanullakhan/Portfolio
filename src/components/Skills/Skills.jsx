import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiSqlite,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-[#020617]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="text-sky-400">
            Explore
          </p>

          <h2 className="text-5xl font-bold mt-3">

            My Skills

          </h2>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 mt-20">

          <SkillCategory
            title="Frontend"
            skills={[
              { icon: <FaHtml5 />, name: "HTML5" },
              { icon: <FaCss3Alt />, name: "CSS3" },
              { icon: <FaJsSquare />, name: "JavaScript" },
              { icon: <FaReact />, name: "React.js" },
            ]}
          />

          <SkillCategory
            title="Backend"
            skills={[
              { icon: <FaNodeJs />, name: "Node.js" },
              { icon: <SiExpress />, name: "Express.js" },
              { icon: <FaPython />, name: "Python" },
            ]}
          />

          <SkillCategory
            title="Database"
            skills={[
              { icon: <SiMongodb />, name: "MongoDB" },
              { icon: <SiMysql />, name: "MySQL" },
              { icon: <SiSqlite />, name: "SQLite" },
            ]}
          />

          <SkillCategory
            title="Tools"
            skills={[
              { icon: <FaGitAlt />, name: "Git" },
              { icon: <FaGithub />, name: "GitHub" },
              { icon: <SiPostman />, name: "Postman" },
              { icon: <VscVscode />, name: "VS Code" },
            ]}
          />

        </div>

      </div>
    </section>
  );
}

function SkillCategory({ title, skills }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-slate-900 border border-slate-700 rounded-3xl p-8"
    >

      <h3 className="text-3xl font-bold text-sky-400 mb-8">
        {title}
      </h3>

      <div className="grid grid-cols-2 gap-5">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-4 bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition-all duration-300"
          >

            <div className="text-3xl text-sky-400">

              {skill.icon}

            </div>

            <p className="font-medium">

              {skill.name}

            </p>

          </div>
        ))}

      </div>

    </motion.div>
  );
}

export default Skills;