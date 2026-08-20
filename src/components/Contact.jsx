function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-950">
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-cyan-400 font-medium mb-2">
          Get In Touch
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Let's Work Together
        </h2>

        <p className="max-w-2xl mx-auto text-gray-400 leading-relaxed mb-10">
          I'm currently looking for opportunities as a Java Full Stack
          Developer. If you have an opportunity, project or just want
          to connect, feel free to reach out.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">

          <a
            href="mailto:prakashchaurasiya85307@gmail.com"
            className="px-7 py-3 bg-cyan-400 text-gray-950 font-semibold rounded-lg hover:bg-cyan-300 transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/prakashchaurasiya-25"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 border border-gray-700 text-white font-semibold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            GitHub
          </a>

        </div>

        <div className="flex justify-center gap-8 text-gray-400">

          <a
            href="https://github.com/prakashchaurasiya-25"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/prakash-chaurasiya-86193027a/"
            className="hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  )
}

export default Contact