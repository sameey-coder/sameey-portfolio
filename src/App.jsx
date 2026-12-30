import AppShell from './components/layout/AppShell'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

function App() {
  return (
    <AppShell>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </AppShell>
  )
}

export default App
