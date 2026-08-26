function Projects() {
  const projects = [
    {
      title: "Employee AI Assistant",
      description:
        "An AI-powered full-stack employee management system with CRUD operations, dashboard analytics, search functionality, REST APIs, and a Google Gemini-powered AI assistant for natural-language employee queries.",
      tech: [
        "Java 17",
        "Spring Boot",
        "React.js",
        "MySQL",
        "Spring AI",
        "Google Gemini",
      ],
      type: "Full Stack + AI",
      github:
        "https://github.com/prakashchaurasiya-25/employee-ai-assistant",
    },

    {
      title: "Employee Management System",
      description:
        "A Java-based employee management application with CRUD operations and MySQL database integration for managing employee records.",
      tech: ["Java", "J2EE", "MySQL", "JDBC"],
      type: "Java Full Stack",
      github:
        "https://github.com/prakashchaurasiya-25/employee-management-system",
    },

    {
      title: "Hand Gesture Controlled Virtual Mouse",
      description:
        "A real-time computer vision application using hand tracking and gesture recognition to control cursor movement and mouse actions.",
      tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      type: "Computer Vision",
      github:
        "https://github.com/prakashchaurasiya-25/Academic_Project",
    },

    {
  title: "Marvel Studio",
  description:
    "A full-stack photography studio website built with the MERN stack, featuring service showcase, gallery, online booking, customer enquiries, REST APIs, and MongoDB data persistence.",
  tech: [
    "React.js",
    "Vite",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
  ],
  type: "MERN Full Stack",
  github:
    "https://github.com/prakashchaurasiya-25/Marvel-Studio-mern",
},
  ]

  return (
    <section id="projects" className="py-24 px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 font-medium mb-2">
            What I've Built
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Featured Projects
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-5 leading-relaxed">
            A selection of projects demonstrating my experience in
            Java full-stack development, AI integration and computer vision.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project, index) => (
            <article
              key={project.title}
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
              className="group relative flex flex-col bg-gray-900 border border-gray-800 rounded-2xl p-7 hover:border-cyan-400/50 hover:-translate-y-2 transition-all duration-300 overflow-hidden fade-up"
            >

              {/* Project Number + Type */}
              <div className="flex items-center justify-between mb-6">

                <span className="text-4xl font-bold text-gray-800">
                  0{index + 1}
                </span>

                <span className="text-sm text-cyan-400 font-medium">
                  {project.type}
                </span>

              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-4">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Technologies */}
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

              {/* GitHub */}
              <div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 font-medium hover:text-cyan-300 transition"
                >
                  View on GitHub →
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