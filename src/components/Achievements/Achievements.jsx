import { motion } from "framer-motion";

import {
 FaAward,
 FaGraduationCap,
 FaFileAlt,
 FaBriefcase
} from "react-icons/fa";

const achievements = [

{
icon:<FaAward/>,

title:"Best Paper Award",

description:
"Received the Best Paper Award for presenting the research paper 'Deep Learning-Based Human Age and Gender Recognition'."
},

{
icon:<FaGraduationCap/>,

title:"Class Topper",

description:
"Recognized as Class Topper for outstanding academic performance."
},

{
icon:<FaFileAlt/>,

title:"IEEE Research Paper",

description:
"Published research work on Deep Learning-Based Human Age and Gender Recognition."
},

{
icon:<FaBriefcase/>,

title:"Internships",

description:
"Completed internships in MERN Full Stack Development and Front-End Web Development."
}

];

function Achievements(){

return(

<section
id="achievements"
className="py-28 bg-slate-950"
>

<div className="max-w-7xl mx-auto px-6">

<div className="text-center">

<p className="text-sky-400 text-lg">

My Journey

</p>

<h2 className="text-5xl font-bold mt-3">

Achievements

</h2>

<div className="w-24 h-1 bg-sky-400 rounded-full mx-auto mt-5"></div>

</div>

        {/* Achievement Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {achievements.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="
                bg-slate-900
                border
                border-slate-700
                rounded-3xl
                p-8
                hover:border-sky-400
                hover:-translate-y-3
                hover:shadow-[0_0_30px_rgba(56,189,248,0.2)]
                transition-all
                duration-300
                text-center
              "
            >

              {/* Icon */}

              <div
                className="
                  w-20
                  h-20
                  mx-auto
                  rounded-full
                  bg-sky-500/10
                  flex
                  items-center
                  justify-center
                  text-sky-400
                  text-4xl
                  border
                  border-sky-500/20
                "
              >

                {item.icon}

              </div>

              {/* Title */}

              <h3 className="text-2xl font-bold mt-8">

                {item.title}

              </h3>

              {/* Description */}

              <p className="text-slate-400 mt-5 leading-8">

                {item.description}

              </p>

            </motion.div>

          ))}

        </div>

              </div>

    </section>

  );

}

export default Achievements;