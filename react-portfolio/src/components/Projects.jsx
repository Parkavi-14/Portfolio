import { useState } from "react";
import { motion } from "framer-motion";

const projects = [

  {
    title: "Portfolio Generator",

    short:
      "Interactive portfolio website generator",

    tech:
      "React • Tailwind CSS • Django • Django REST Framework • MongoDB",

    description:
      "Developed a full-stack AI-powered Portfolio Generator platform using React, Tailwind CSS, Django REST Framework, and MongoDB. The application allows users to enter portfolio details, upload projects, select theme colors, and dynamically generate responsive animated portfolio websites. Implemented reusable templates, modern UI components, project management features, and MongoDB-based dynamic data storage for customizable portfolio generation.",
  },
  {
    title: "Smart Calculator App",

    short:
      "Interactive calculator application with advanced mathematical operations.",

    tech:
      "React • JavaScript • Tailwind CSS",

    description:
      "Developed a modern Smart Calculator application with a responsive user interface and real-time mathematical computations. The application supports arithmetic operations, percentage calculations, decimal operations, and dynamic expression evaluation with clean UI interactions. Designed using React and Tailwind CSS with focus on responsive design, smooth user experience, and interactive frontend functionality.",
  },
  {
    title: "SentiView",
    short:
      "AI-powered sentiment analysis and fake review detection platform.",

    tech:
      "React • TypeScript • Django • DistilBERT • PyTorch",

    description:
      "Developed a complete AI-powered sentiment analysis and fake review detection platform using fine-tuned DistilBERT transformer models. The system performs aspect-based sentiment analysis, fake review classification, keyword impact analysis, product comparison, and trust-aware sentiment scoring. Built with Django REST Framework backend and modern React frontend.",
  },


  {
    title: "AI-Powered Skin Lesion Analyzer",

    short:
      "Deep learning based skin disease classification system.",

    tech:
      "Python • PyTorch • DenseNet121 • OpenCV • Streamlit",

    description:
      "Built a deep learning-based medical image analysis system using DenseNet121 transfer learning architecture trained on the HAM10000 dataset. The system classifies skin lesions and evaluates performance using confusion matrix and classification metrics.",
  },

  {
    title: "Sentiment Analysis on Social Media",

    short:
      "DistilBERT-based sentiment classification system.",

    tech:
      "Python • NLP • DistilBERT • Machine Learning",

    description:
      "Developed a social media sentiment analysis model using DistilBERT transformer architecture. Implemented preprocessing pipelines, contextual embeddings, and evaluated performance using confusion matrix and classification metrics.",
  },

  {
    title: "Real-Time Multi-Color Object Detection",

    short:
      "OpenCV-based real-time computer vision application.",

    tech:
      "Python • OpenCV • NumPy • Computer Vision",

    description:
      "Created a real-time multi-color object detection system using OpenCV and HSV color space segmentation. The application tracks colored objects through webcam input with real-time frame processing.",
  },

  {
    title: "BOOKHUB",

    short:
      "Books e-commerce and student marketplace platform.",

    tech:
      "HTML • CSS • JavaScript • PHP • MySQL",

    description:
      "Developed a responsive online bookstore where users can browse, search, and purchase books. Added a student marketplace feature enabling users to buy and sell used books with backend database integration.",
  },


];

function Projects() {

  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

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
          Projects
        </motion.h2>

        <div className="
          grid
          md:grid-cols-2
          gap-10
        ">

          {projects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
             className="
              bg-slate-800
              p-6
              rounded-2xl
              shadow-lg
              hover:scale-105
              hover:shadow-indigo-500/20
              transition
              duration-300
              max-w-[500px]
              text-center
              flex
              flex-col
              items-center
            "
            >

              <h3 className="
                text-3xl
                font-bold
                mb-5
              ">
                {project.title}
              </h3>

              <p className="
                text-gray-300
                leading-7
              ">
                {project.short}
              </p>

              <p className="
                mt-5
                text-indigo-400
                font-semibold
              ">
                {project.tech}
              </p>

              <button
                onClick={() => setSelectedProject(project)}
                className="
                  mt-8
                  mx-auto
                  bg-indigo-500
                  px-6
                  py-3
                  rounded-xl
                  hover:bg-indigo-600
                  transition
                "
              >
                View Project
              </button>

            </motion.div>

          ))}

        </div>

        {/* MODAL */}

        {selectedProject && (

          <div className="
            fixed
            inset-0
            bg-black/70
            flex
            items-center
            justify-center
            z-50
            px-6
          ">

            <div className="
              bg-slate-900
              max-w-3xl
              w-full
              p-10
              rounded-3xl
              relative
              border
              border-indigo-500
            ">

              <button
                onClick={() => setSelectedProject(null)}
                className="
                  absolute
                  top-5
                  right-5
                  text-2xl
                  hover:text-red-500
                "
              >
                ✕
              </button>

              <h2 className="
                text-4xl
                font-bold
                text-indigo-400
                mb-6
              ">
                {selectedProject.title}
              </h2>

              <p className="
                text-indigo-300
                mb-6
                font-semibold
              ">
                {selectedProject.tech}
              </p>

              <p className="
                text-gray-300
                leading-8
                text-lg
              ">
                {selectedProject.description}
              </p>

            </div>

          </div>

        )}

      </div>
    </section>
  );
}

export default Projects;