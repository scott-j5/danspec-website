import { useEffect } from 'react'
import { Capabilities } from './components/Capabilities'
import { Compliance } from './components/Compliance'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Method } from './components/Method'
import { Projects } from './components/Projects'
import { Region } from './components/Region'

function scrollToHash() {
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (!id) return
  document.getElementById(id)?.scrollIntoView()
}

export default function App() {
  useEffect(() => {
    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    window.addEventListener('load', scrollToHash)
    return () => {
      window.removeEventListener('hashchange', scrollToHash)
      window.removeEventListener('load', scrollToHash)
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Compliance />
        <Capabilities />
        <Projects />
        <Method />
        <Region />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
