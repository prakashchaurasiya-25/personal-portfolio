function Projects() {
  const projects = [
    {
      title: "Brahmo Rules Engine",
      description:
        "A rule-based knowledge filtering engine that processes and filters knowledge using configurable business rules and REST APIs.",
      tech: ["Python", "FastAPI", "Supabase", "PostgreSQL", "REST API"],
      type: "Backend Project",
      github:
        "https://github.com/prakashchaurasiya-25/brahmo-rules-engine",
    },
    {
      title: "Employee Management System",
      description:
        "A Java-based employee management application with CRUD operations and database integration for managing employee records.",
      tech: ["Java", "J2EE", "MySQL", "JDBC"],
      type: "Java Project",
      github:
        "https://github.com/prakashchaurasiya-25/employee-management-system",
    },
    {
      title: "Hand Gesture Controlled Virtual Mouse",
      description:
        "A real-time virtual mouse using hand tracking and gesture recognition to control cursor movement and mouse actions.",
      tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      type: "Computer Vision",
      github:
        "https://github.com/prakashchaurasiya-25/Academic_Project",
    },
  ]

  return (
    <section id="projects" className="py-24 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-cyan-400 font-medium mb-2">
            What I've Built
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Featured Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project) => (
            <article
            style={{
              animationDelay: `${projects.indexOf(project) * 0.15}s`,
            }}
              key={project.title}
              className="group relative flex flex-col bg-gray-900 border border-gray-800 rounded-2xl p-7 hover:border-cyan-400/50 hover:-translate-y-2 transition-all duration-300 overflow-hidden fade-up"
            >

              <span className="text-sm text-cyan-400 font-medium mb-4">
                <div className="flex items-center justify-between mb-6">
              <span className="text-4xl font-bold text-gray-800">
                   0{projects.indexOf(project) + 1}
              </span>

              <span className="text-sm text-cyan-400 font-medium">
                   {project.type}
              </span>
</div>
                {project.type}
              </span>

              <h3 className="text-2xl font-bold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1.5 text-sm text-gray-300 bg-gray-950 border border-gray-800 rounded-lg"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 font-medium hover:text-cyan-300 transition"
                >
                  GitHub →
                </a>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects