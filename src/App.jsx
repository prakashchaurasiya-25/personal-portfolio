import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Education from "./components/Education"
import Contact from "./components/Contact"

function App() {
  return (
    <>
      <Navbar />

      <main className="bg-gray-950 text-white">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />

        <footer className="border-t border-gray-800 bg-gray-950 py-6 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Prakash Chaurasiya. All rights reserved.
          </p>
        </footer>
      </main>
    </>
  )
}

export default App