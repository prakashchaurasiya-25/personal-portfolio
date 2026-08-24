import { useState } from "react"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ]

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className="text-2xl font-bold text-white"
          >
            Prakash<span className="text-cyan-400">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-cyan-400 transition"
              >
                {link.name}
              </a>
            ))}

            {/* Resume */}
            <a
              href="/Prakash-Chaurasiya-Resume.pdf"
              download="Prakash-Chaurasiya-Resume.pdf"
              className="px-4 py-2 bg-cyan-400 text-gray-950 font-semibold rounded-lg hover:bg-cyan-300 transition"
            >
              Resume
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-cyan-400 text-2xl"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-800 pt-4">

            <div className="flex flex-col gap-4">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="text-gray-300 hover:text-cyan-400 transition"
                >
                  {link.name}
                </a>
              ))}

              {/* Mobile Resume */}
              <a
                href="/Prakash-Chaurasiya-Resume.pdf"
                download="Prakash-Chaurasiya-Resume.pdf"
                onClick={handleLinkClick}
                className="inline-block text-center px-4 py-2 bg-cyan-400 text-gray-950 font-semibold rounded-lg hover:bg-cyan-300 transition"
              >
                Download Resume
              </a>

            </div>

          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar