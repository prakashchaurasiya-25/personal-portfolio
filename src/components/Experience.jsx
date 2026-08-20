function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-gray-900">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-cyan-400 font-medium mb-2">
            My Journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Experience
          </h2>
        </div>

        <div className="relative border-l border-gray-700 ml-4 md:ml-8">

          <div className="relative pl-8 md:pl-12">

            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900" />

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-6 md:p-8">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Java Intern
                  </h3>

                  <p className="text-cyan-400 font-medium">
                    Appsquadz Software Pvt. Ltd.
                  </p>
                </div>

                <span className="text-gray-400 text-sm">
                  Feb 2023 – Jul 2023
                </span>

              </div>

              <p className="text-gray-400 leading-relaxed mb-5">
                Worked as a Java Intern and gained practical experience
                in Java, J2EE and MySQL while contributing to an
                Employee Management System.
              </p>

              <ul className="space-y-3 text-gray-400">

                <li className="flex gap-3">
                  <span className="text-cyan-400">▹</span>
                  Developed CRUD functionality for employee management.
                </li>

                <li className="flex gap-3">
                  <span className="text-cyan-400">▹</span>
                  Worked with Java, J2EE and MySQL for application development.
                </li>

                <li className="flex gap-3">
                  <span className="text-cyan-400">▹</span>
                  Integrated application logic with database operations.
                </li>

                <li className="flex gap-3">
                  <span className="text-cyan-400">▹</span>
                  Collaborated in a team-based software development environment.
                </li>

              </ul>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Experience