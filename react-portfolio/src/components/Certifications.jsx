// ==========================================
// CERTIFICATES + RESEARCH + INTERNSHIP
// + LANGUAGES SECTION
// FILE:
// src/components/ExtraSections.jsx
// ==========================================

import { motion } from "framer-motion";

function ExtraSections() {
  return (
    <section
      className="py-24 px-6"
      id="extra"
    >

      <div className="
        max-w-6xl
        mx-auto
        grid
        md:grid-cols-2
        gap-10
      ">

        {/* LEFT SIDE */}

        <div className="space-y-10">

          {/* CERTIFICATES */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="
              bg-slate-900
              p-8
              rounded-3xl
            "
          >

            <div className="
              flex
              items-center
              gap-4
              mb-6
            ">

              <h2 className="
                text-2xl
                font-bold
                text-indigo-400
                uppercase
              ">
                Certificates
              </h2>

              <div className="
                h-[2px]
                flex-1
                bg-gray-600
              "></div>

            </div>

            <ul className="
              space-y-4
              text-gray-300
              leading-7
            ">

              <li>
                • HTML, CSS, JavaScript - Infosys Springboard
              </li>

              <li>
                • Machine Learning with Python - Coursera
              </li>

              <li>
                • Springboard AWS Foundation Course - AWS Academy
              </li>

              <li>
                • Agile Scrum Practice - Infosys
              </li>

            </ul>

          </motion.div>

          {/* RESEARCH PAPER */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="
              bg-slate-900
              p-8
              rounded-3xl
            "
          >

            <div className="
              flex
              items-center
              gap-4
              mb-6
            ">

              <h2 className="
                text-2xl
                font-bold
                text-indigo-400
                uppercase
              ">
                Research Paper
              </h2>

              <div className="
                h-[2px]
                flex-1
                bg-gray-600
              "></div>

            </div>

            <ul className="
              space-y-4
              text-gray-300
              leading-7
            ">

              <li>
                • Trust-Aware Aspect-Based Sentiment
                Analysis using DistilBERT.
              </li>

            </ul>

          </motion.div>

        </div>

        {/* RIGHT SIDE */}

        <div className="space-y-10">

          {/* INTERNSHIP */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="
              bg-slate-900
              p-8
              rounded-3xl
            "
          >

            <div className="
              flex
              items-center
              gap-4
              mb-6
            ">

              <h2 className="
                text-2xl
                font-bold
                text-indigo-400
                uppercase
              ">
                Internship
              </h2>

              <div className="
                h-[2px]
                flex-1
                bg-gray-600
              "></div>

            </div>

            <ul className="
              space-y-4
              text-gray-300
              leading-7
            ">

              <li>
                • AI-ML Virtual Internship - AICTE
                EduSkills (Google for Developers)
              </li>

            </ul>

          </motion.div>

          {/* LANGUAGES */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="
              bg-slate-900
              p-8
              rounded-3xl
            "
          >

            <div className="
              flex
              items-center
              gap-4
              mb-6
            ">

              <h2 className="
                text-2xl
                font-bold
                text-indigo-400
                uppercase
              ">
                Languages
              </h2>

              <div className="
                h-[2px]
                flex-1
                bg-gray-600
              "></div>

            </div>

            <ul className="
              space-y-4
              text-gray-300
              leading-7
            ">

              <li>
                • English (Proficient)
              </li>

              <li>
                • Tamil (Native)
              </li>

              <li>
                • Kannada
              </li>

              <li>
                • French (Beginner)
              </li>

            </ul>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default ExtraSections;