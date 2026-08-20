function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
      duration: "2024 – 2026",
      score: "CGPA: 7.7",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Mahatma Gandhi Kashi Vidyapith, Varanasi",
      duration: "2021 – 2024",
      score: "61%",
    },
  ]

  return (
    <section id="education" className="py-24 px-6 bg-gray-900">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-cyan-400 font-medium mb-2">
            Academic Background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Education
          </h2>
        </div>

        <div className="space-y-6">
          {education.map((item) => (
            <div
              key={item.degree}
              className="p-6 md:p-8 bg-gray-950 border border-gray-800 rounded-2xl hover:border-cyan-400/50 transition"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {item.degree}
                  </h3>

                  <p className="text-cyan-400 mt-2">
                    {item.institution}
                  </p>
                </div>

                <div className="md:text-right">
                  <p className="text-gray-400">
                    {item.duration}
                  </p>

                  <p className="text-gray-300 font-medium mt-1">
                    {item.score}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Education