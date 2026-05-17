const skills = [
  "Python",
  "C++",
  "Javascript",
  "React",
  "Django",
  "AI/ML concepts",
  "Deep learning",
  "HTML",
  "CSS",
  "OpenCV",
  "MySQL",
  "MongoDB",
  "DSA",
  "Pytorch",
  "Next.js",
  "OOPS",
  "LLM"
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-indigo-400 mb-16">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                bg-slate-800
                p-8
                rounded-3xl
                text-center
                hover:-translate-y-3
                hover:bg-indigo-500
                transition
                duration-300
                cursor-pointer
              "
            >
              <h3 className="text-xl font-semibold">
                {skill}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
