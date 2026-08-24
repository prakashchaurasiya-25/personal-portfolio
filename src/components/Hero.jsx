function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-5xl mx-auto text-center fade-up">

        <p className="text-cyan-400 text-lg md:text-xl font-medium mb-4">
          Hello, I'm
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Prakash Chaurasiya
        </h1>

        <h2 className="text-2xl md:text-4xl font-semibold text-gray-300 mb-6">
          Java Full Stack Developer | Spring Boot | React.js | AI Integration
        </h2>

        <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed mb-10">
          I build scalable full-stack web applications using Java,
          Spring Boot, React.js, REST APIs, MySQL and AI technologies
          such as Spring AI and Google Gemini.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          {/* View Projects */}
          <a
            href="#projects"
            className="px-7 py-3 bg-cyan-400 text-gray-950 font-semibold rounded-lg hover:bg-cyan-300 transition"
          >
            View Projects
          </a>

          {/* Contact */}
          <a
            href="#contact"
            className="px-7 py-3 border border-gray-700 text-white font-semibold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            Contact Me
          </a>

          {/* Resume */}
          <a
            href="/Prakash-Chaurasiya-Resume.pdf"
            download="Prakash-Chaurasiya-Resume.pdf"
            className="px-7 py-3 border border-gray-700 text-white font-semibold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            Download Resume
          </a>

        </div>

      </div>
    </section>
  )
}

export default Hero