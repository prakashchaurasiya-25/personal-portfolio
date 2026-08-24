function Skills() {
  const skillGroups = [
    {
      title: "Backend",
      skills: [
        "Java 17",
        "Spring Boot",
        "Spring Data JPA",
        "Hibernate",
        "REST APIs",
      ],
    },
    {
      title: "Frontend",
      skills: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
      ],
    },
    {
      title: "Database",
      skills: [
        "MySQL",
        "MongoDB",
      ],
    },
    {
      title: "AI Integration",
      skills: [
        "Spring AI",
        "Google Gemini",
        "AI Integration",
      ],
    },
    {
      title: "Tools & DevOps",
      skills: [
        "Git",
        "GitHub",
        "Maven",
        "Postman",
        "Docker",
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 font-medium mb-2">
            My Technical Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Skills
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-5 leading-relaxed">
            Technologies and tools I use to build full-stack web
            applications and AI-powered solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-cyan-400/50 transition"
            >

              <h3 className="text-xl font-semibold text-white mb-5">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 text-sm text-cyan-300 bg-gray-950 border border-gray-800 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Skills