function About() {
  return (
    <section id="about" className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 font-medium mb-2">
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            About Me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* About Text */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-5">
              Java Full Stack Developer | AI Integration
            </h3>

            <p className="text-gray-400 leading-relaxed mb-5">
              I'm a Java Full Stack Developer focused on building
              reliable, scalable and user-friendly web applications
              using modern full-stack technologies.
            </p>

            <p className="text-gray-400 leading-relaxed mb-5">
              I work with Java, Spring Boot, Spring Data JPA, Hibernate,
              REST APIs, React.js and MySQL to develop complete
              full-stack applications. I also have hands-on experience
              integrating AI capabilities using Spring AI and Google Gemini.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I enjoy solving real-world problems, building practical
              software solutions and continuously improving my
              development skills. My goal is to grow as a professional
              software developer and contribute to impactful projects.
            </p>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-5">

            {/* Frontend */}
            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Frontend
              </h4>

              <p className="text-gray-400">
                React.js, JavaScript, HTML5, CSS3, Bootstrap
              </p>
            </div>

            {/* Backend */}
            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Backend
              </h4>

              <p className="text-gray-400">
                Java 17, Spring Boot, Spring Data JPA,
                Hibernate, REST APIs
              </p>
            </div>

            {/* Database */}
            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Database
              </h4>

              <p className="text-gray-400">
                MySQL, MongoDB
              </p>
            </div>

            {/* AI */}
            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                AI Integration
              </h4>

              <p className="text-gray-400">
                Spring AI, Google Gemini
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About