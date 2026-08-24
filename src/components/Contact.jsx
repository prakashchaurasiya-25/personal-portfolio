function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-950">
      <div className="max-w-4xl mx-auto text-center">

        {/* Section Heading */}
        <p className="text-cyan-400 font-medium mb-2">
          Get In Touch
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Let's Work Together
        </h2>

        <p className="max-w-2xl mx-auto text-gray-400 leading-relaxed mb-10">
          I'm currently looking for opportunities as a Java Full Stack
          Developer with a focus on Spring Boot, React.js and AI
          integration. If you have an opportunity, project or just want
          to connect, feel free to reach out.
        </p>

        {/* Main Contact Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">

          {/* Email */}
          <a
            href="mailto:prakashchaurasiya85307@gmail.com"
            className="px-7 py-3 bg-cyan-400 text-gray-950 font-semibold rounded-lg hover:bg-cyan-300 transition"
          >
            Email Me
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/prakash-chaurasiya-86193027a/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 border border-gray-700 text-white font-semibold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/prakashchaurasiya-25"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 border border-gray-700 text-white font-semibold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition"
          >
            GitHub
          </a>

        </div>

        {/* Contact Details */}
        <div className="flex flex-col items-center gap-3 mb-10">

          <a
            href="mailto:prakashchaurasiya85307@gmail.com"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            prakashchaurasiya85307@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/prakash-chaurasiya-86193027a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            LinkedIn Profile
          </a>

          <a
            href="https://github.com/prakashchaurasiya-25"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition"
          >
            GitHub Profile
          </a>

        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Prakash Chaurasiya. All rights reserved.
          </p>

          <p className="text-gray-600 text-sm mt-2">
            Java Full Stack Developer | Spring Boot | React.js | AI Integration
          </p>
        </div>

      </div>
    </section>
  )
}

export default Contact