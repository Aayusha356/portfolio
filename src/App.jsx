import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import AOS from 'aos'
import 'aos/dist/aos.css'
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"


const App = () => {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() =>{
    AOS.refresh()
  },[darkMode])

  const toggleDarkMode = () =>{
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <div className={
      darkMode
      ? 'bg-gradient-to-br from-gray-900 via-[#0d1826] to-gray-800 min-h-screen text-white'
      : 'bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen text-gray-900'
    }>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode}/>
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode}/>
      <Skills darkMode={darkMode}/>
      <Projects darkMode={darkMode}/>
      <Contact darkMode={darkMode}/>
    </div>
  )
}

export default App
