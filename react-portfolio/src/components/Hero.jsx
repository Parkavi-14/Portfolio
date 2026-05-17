import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="
      min-h-screen
      w-full
      bg-[#090B1A]
      overflow-hidden
      relative
      flex
      items-center
      px-6
      pt-24
      pb-16
    ">

      {/* BACKGROUND GLOW */}

      <div className="
        absolute
        top-[-100px]
        right-[-100px]
        w-[350px]
        h-[350px]
        bg-pink-500/10
        blur-[120px]
        rounded-full
      "></div>

      <div className="
        absolute
        bottom-[-100px]
        left-[-100px]
        w-[300px]
        h-[300px]
        bg-purple-500/10
        blur-[120px]
        rounded-full
      "></div>

      {/* MAIN CONTAINER */}

      <div className="
        max-w-7xl
        mx-auto
        w-full
        grid
        lg:grid-cols-2
        gap-10
        items-center
      ">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="z-10"
        >

          {/* SMALL TITLE */}

          <p className="
            text-purple-400
            uppercase
            tracking-[5px]
            text-xs
            mb-5
          ">
            Portfolio
          </p>

          {/* TITLE */}

          <h1 className="
            text-[42px]
            sm:text-[52px]
            md:text-[65px]
            lg:text-[72px]
            font-black
            leading-[1]
            text-white
          ">
            Hi,
            <br />

            I’m Parkavi,
            <br />

            <span className="
              bg-gradient-to-r
              from-pink-500
              via-purple-400
              to-blue-400
              bg-clip-text
              text-transparent
            ">
              Python
              <br />
              Fullstack
            </span>

          </h1>

          {/* SUBTITLE */}

          <h2 className="
            mt-4
            text-xl
            md:text-3xl
            font-bold
            text-purple-300
          ">
            AI/ML Development
          </h2>

          {/* DESCRIPTION */}

          <p className="
            mt-6
            max-w-lg
            text-gray-400
            text-sm
            md:text-base
            leading-8
          ">
            Building intelligent applications using
            Python Fullstack Development,
            Machine Learning and scalable
            AI-powered systems.
          </p>

          {/* BUTTONS */}

          <div className="
            mt-8
            flex
            flex-wrap
            gap-4
          ">

            <a
              href="#projects"
              className="
                bg-gradient-to-r
                from-pink-500
                to-purple-500
                px-7
                py-3
                rounded-2xl
                text-sm
                font-bold
                hover:scale-105
                transition
              "
            >
              My Work
            </a>

            <a
              href="/resume.pdf"
              download
              className="
                border-2
                border-purple-400
                px-7
                py-3
                rounded-2xl
                text-sm
                font-bold
                hover:bg-purple-500
                transition
              "
            >
              Resume
            </a>

          </div>

          {/* SOCIAL ICONS */}

        <div className="
          mt-10
          flex
          gap-8
          text-3xl
          text-gray-400
        ">

          {/* GITHUB */}

          <a
            href="https://github.com/Parkavi-14"
            target="_blank"
            className="
              hover:text-white
              hover:scale-125
              transition
            "
          >
            <FaGithub />
          </a>

          {/* LINKEDIN */}

          <a
            href="https://www.linkedin.com/in/parkavi-sundar-5b5790357?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            className="
              hover:text-blue-400
              hover:scale-125
              transition
            "
          >
            <FaLinkedin />
          </a>

        </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="
            hidden
            lg:flex
            justify-center
            items-center
            relative
            w-full
          "
        >

          {/* MAIN CARD */}

          <div className="
            relative
            w-[300px]
            h-[450px]
            rounded-[35px]
            bg-gradient-to-b
            from-[#1A1A2F]
            to-[#10101D]
            border
            border-purple-500/20
            rotate-12
            shadow-[0_0_30px_rgba(168,85,247,0.2)]
            overflow-hidden
          ">

            {/* TOP CARD */}

            <div className="
              absolute
              top-6
              left-[-20px]
              bg-[#1C1C35]
              w-[180px]
              p-5
              rounded-3xl
              shadow-xl
              z-20
            ">

              <h3 className="
                text-xl
                font-bold
                text-white
                leading-8
              ">
                Python
                <br />
                Fullstack
              </h3>

              <p className="
                mt-3
                text-gray-400
                text-sm
                leading-6
              ">
                Django • React •
                MongoDB
              </p>

            </div>

            {/* CODE */}

            <div className="
              absolute
              top-36
              left-8
              text-gray-400
              font-mono
              text-xs
              leading-8
              z-10
            ">

              <p>def build_ai_app():</p>

              <p className="ml-4">
                skills = [
              </p>

              <p className="ml-8">
                \"Python\",
              </p>

              <p className="ml-8">
                \"Django\",
              </p>

              <p className="ml-8">
                \"React\",
              </p>

              <p className="ml-8">
                \"Machine Learning\",
              </p>

              <p className="ml-8">
                \"Deep Learning\",
              </p>

              <p className="ml-8">
                \"NLP\"
              </p>

              <p className="ml-4">
                ]
              </p>

            </div>

            {/* BOTTOM CARD */}

            <div className="
              absolute
              bottom-8
              right-[-20px]
              bg-[#1C1C35]
              w-[190px]
              p-5
              rounded-3xl
              shadow-xl
              z-20
            ">

              <h3 className="
                text-xl
                font-bold
                text-white
              ">
                AI/ML Concepts
              </h3>

              <p className="
                mt-3
                text-gray-400
                text-sm
                leading-6
              ">
                ML • DL • NLP •
                Computer Vision
              </p>

            </div>

            {/* GLOW BALL */}

            <div className="
              absolute
              bottom-[-15px]
              left-[-15px]
              w-16
              h-16
              rounded-full
              bg-gradient-to-r
              from-pink-500
              to-purple-500
              blur-sm
            "></div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;