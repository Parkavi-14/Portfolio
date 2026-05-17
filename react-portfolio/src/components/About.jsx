import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            text-5xl
            font-bold
            text-indigo-400
            mb-16
            text-center
          "
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="
            bg-slate-800
            p-12
            rounded-3xl
            shadow-2xl
            border
            border-slate-700
          "
        >

          <p className="
            text-base
            md:text-lg
            text-gray-300
            leading-8
          ">
            <p className="
  text-base
  md:text-lg
  text-gray-300
  leading-8
">
    Computer Science and Engineering student with
    strong interests in Problem Solving,Full Stack Development, Machine Learning and Software Development.Skilled in programming languages like Python
    and C++, Data Structures and Algorithms,
    Object-Oriented Programming concepts,
    and AI-powered application development.

    <br /><br />

    Experienced in working with technologies such as
    React.js, Django, MongoDB, OpenCV, PyTorch,
    DistilBERT, and DenseNet121 for developing
    scalable and intelligent systems.

    <br /><br />

    Passionate about building responsive web
    applications, integrating modern UI/UX
    practices, and developing real-world
    AI-driven solutions.Interested in developing efficient backend systems,
    creating interactive frontend applications,
    and implementing AI/ML concepts in modern
    software products.

    <br /><br />

    Continuously learning new technologies,
    improving problem-solving skills,
    and exploring innovative approaches
    to software and AI application development.

  </p>
            <br /><br />

            Areas of Interest:
          </p>

    
          <div className="
            mt-10
            grid
            md:grid-cols-2
            gap-6
          ">

            <div className="
              bg-slate-900
              p-6
              rounded-2xl
            ">
              💻 Software Development
            </div>

            <div className="
              bg-slate-900
              p-6
              rounded-2xl
            ">
               🤖 AI/ML Concepts
              
            </div>

            <div className="
              bg-slate-900
              p-6
              rounded-2xl
            ">
              🔍 Problem Solving & DSA
            </div>

            <div className="
              bg-slate-900
              p-6
              rounded-2xl
            ">
              🌐 Full Stack Web Development
            </div>

            <div className="
              bg-slate-900
              p-6
              rounded-2xl
            ">
              🐍 Python Development

            </div>

            <div className="
              bg-slate-900
              p-6
              rounded-2xl
            ">
              🎨 Modern Frontend Design
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default About;