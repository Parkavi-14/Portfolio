import { motion } from "framer-motion";

function Resume() {
  return (
    <section
      id="resume"
      className="py-28 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            text-5xl
            font-bold
            text-indigo-400
            mb-10
          "
        >
          Resume
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="
            bg-slate-800
            p-12
            rounded-3xl
            shadow-xl
          "
        >

          <p className="
            text-gray-300
            text-lg
            leading-8
            mb-10
          ">
            Download my professional resume containing
            my skills, projects, research work,
            certifications, internships, and technical expertise.
          </p>

          <a
            href="/resume.pdf"
            download
            className="
              inline-block
              bg-indigo-500
              px-10
              py-5
              rounded-2xl
              text-xl
              font-semibold
              hover:bg-indigo-600
              transition
              glow
            "
          >
            Download Resume
          </a>

        </motion.div>

      </div>
    </section>
  );
}

export default Resume;