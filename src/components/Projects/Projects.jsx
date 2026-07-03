import { motion } from "framer-motion";
import { FaGithub, FaPython } from "react-icons/fa";
import {
  SiTensorflow,
  SiKeras,
  SiFlask,
  SiOpencv,
} from "react-icons/si";

import age from "../../assets/images/age-gender.png";
import doctor from "../../assets/images/doctor.png";
import weather from "../../assets/images/weather.png";

function Projects() {
  return (
    <section
      id="projects"
      className="py-28 bg-[#020617]"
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

          <p className="text-sky-400 text-lg font-medium">

            My Work

          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-3">

            Featured{" "}

            <span className="text-sky-400">

              Projects

            </span>

          </h2>

          <div className="w-28 h-1 bg-sky-400 mx-auto mt-5 rounded-full"></div>

        </motion.div>



        {/* Featured Project */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mt-20 bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-sky-400 transition-all duration-300"
        >

          {/* Badge */}

          <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 rounded-full px-5 py-2 text-sm font-semibold">

            🏆 FEATURED PROJECT

          </div>

          {/* Grid */}

          <div className="grid lg:grid-cols-2 gap-10 items-center mt-8">

            {/* Image */}

            <div className="overflow-hidden rounded-2xl border border-slate-700">

              <img
                src={age}
                alt="Age & Gender Recognition"
                className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
              />

            </div>

            {/* Content */}

            <div>

              <h3 className="text-4xl font-bold leading-tight">

                Deep Learning-Based Human Age & Gender Recognition

              </h3>

              <p className="text-slate-400 mt-6 leading-8">

                Developed a deep learning web application that predicts
                human age and gender from uploaded facial images using
                Convolutional Neural Networks (CNN).

                <br /><br />

                Built using TensorFlow, OpenCV, Flask and Python
                to provide accurate real-time predictions through
                a user-friendly web interface.

              </p>

              {/* Tech Stack */}

              <div className="flex flex-wrap gap-3 mt-8">

                <Tech icon={<FaPython />} name="Python" />

                <Tech icon={<SiTensorflow />} name="TensorFlow" />

                <Tech icon={<SiKeras />} name="Keras" />

                <Tech icon={<SiFlask />} name="Flask" />

                <Tech icon={<SiOpencv />} name="OpenCV" />

                <Tech icon={"CNN"} name="CNN" />

              </div>

              {/* GitHub Button */}

              <div className="mt-10">

                <a
                  href="https://github.com/Afnanullakhan/age-gender-app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
                >

                  <FaGithub />

                  GitHub Repository

                </a>

              </div>

            </div>

          </div>

        </motion.div>

                {/* Bottom Project Cards */}

        <div className="grid lg:grid-cols-2 gap-8 mt-10">

          {/* Doctor Appointment Project */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden hover:border-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] transition-all duration-300"
          >

            {/* Project Image */}

            <div className="overflow-hidden">

              <img
                src={doctor}
                alt="Doctor Appointment"
                className="w-full h-60 object-cover hover:scale-105 transition-transform duration-500"
              />

            </div>

            <div className="p-7">

              <h3 className="text-3xl font-bold">

                Online Appointment Booking System

              </h3>

              <p className="mt-5 text-slate-400 leading-8">

                Developed a full-stack Online Appointment Booking
                System using React, Node.js, Express.js and MongoDB.

                Built secure authentication,
                appointment scheduling,
                appointment management
                and responsive dashboards.

              </p>

              {/* Technologies */}

              <div className="flex flex-wrap gap-3 mt-8">

                <Tech name="React" />

                <Tech name="Node.js" />

                <Tech name="Express" />

                <Tech name="MongoDB" />

                <Tech name="JavaScript" />

                <Tech name="CSS" />

              </div>

              {/* GitHub */}

              <div className="mt-8">

                <a
                  href="YOUR_DOCTOR_GITHUB"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 px-7 py-3 rounded-xl font-semibold transition-all duration-300"
                >

                  <FaGithub />

                  GitHub Repository

                </a>

              </div>

            </div>

          </motion.div>

                    {/* Weather Forecast Project */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden hover:border-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,0.15)] transition-all duration-300"
          >

            {/* Project Image */}

            <div className="overflow-hidden">

              <img
                src={weather}
                alt="Weather Forecast"
                className="w-full h-60 object-cover hover:scale-105 transition-transform duration-500"
              />

            </div>

            <div className="p-7">

              <h3 className="text-3xl font-bold">

                Weather Forecast Application

              </h3>

              <p className="mt-5 text-slate-400 leading-8">

                Developed a responsive weather forecasting application
                using React and Weather API with real-time weather
                updates, city search and a clean user interface.

              </p>

              {/* Technologies */}

              <div className="flex flex-wrap gap-3 mt-8">

                <Tech name="React" />

                <Tech name="JavaScript" />

                <Tech name="Weather API" />

                <Tech name="CSS" />

              </div>

              {/* Buttons */}

              <div className="flex gap-4 mt-8">

                <a
                  href="https://github.com/Afnanullakhan/weather-forecast-app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                >

                  <FaGithub />

                  GitHub

                </a>

                <a
                  href="https://afnanullakhan.github.io/weather-forecast-app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-green-500 text-green-400 hover:bg-green-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                >

                  🌐 Live Demo

                </a>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>

  );

}

/* ----------------------------- */
/* Tech Badge Component */
/* ----------------------------- */

function Tech({ icon, name }) {

  return (

    <div
      className="
      flex
      items-center
      gap-2
      px-4
      py-2
      rounded-xl
      border
      border-slate-700
      bg-slate-800
      hover:border-sky-400
      hover:bg-slate-700
      transition-all
      duration-300"
    >

      {icon && (
        <span className="text-sky-400 text-lg">
          {icon}
        </span>
      )}

      <span className="text-white text-sm font-medium">

        {name}

      </span>

    </div>

  );

}

export default Projects;