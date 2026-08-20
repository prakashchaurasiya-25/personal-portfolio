function About() {
  return (
    <section id="about" className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">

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
              Java Full Stack Developer
            </h3>

            <p className="text-gray-400 leading-relaxed mb-5">
              I'm a passionate Java Full Stack Developer focused on
              building reliable, scalable and user-friendly web
              applications.
            </p>

            <p className="text-gray-400 leading-relaxed mb-5">
              I work with Java, Spring Boot, REST APIs, React.js and
              databases to develop complete full-stack applications.
              I enjoy solving problems and continuously improving my
              development skills.
            </p>

            <p className="text-gray-400 leading-relaxed">
              My goal is to contribute to real-world software projects
              and grow as a professional software developer.
            </p>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-5">

            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Frontend
              </h4>
              <p className="text-gray-400">
                React.js, JavaScript, HTML, CSS
              </p>
            </div>

            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Backend
              </h4>
              <p className="text-gray-400">
                Java, Spring Boot, REST APIs
              </p>
            </div>

            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Database
              </h4>
              <p className="text-gray-400">
                MySQL, MongoDB
              </p>
            </div>

            <div className="p-6 bg-gray-950 border border-gray-800 rounded-xl">
              <h4 className="text-cyan-400 font-semibold mb-2">
                Tools
              </h4>
              <p className="text-gray-400">
                Git, GitHub, Maven, Postman
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default About