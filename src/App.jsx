import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import { navLinks } from './nav'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {navLinks.map((section) => {
          if (section.id === 'inicio') return <Hero key="inicio" />

          const Title = 'h2'

          return (
            <section
              key={section.id}
              id={section.id}
              className="band flex min-h-screen scroll-mt-20 flex-col justify-center border-b border-line px-6 py-24 min-[1360px]:px-10"
            >
              <p className="text-sm font-medium tracking-tight text-blue">
                {section.label}
              </p>
              <Title className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink min-[1180px]:text-6xl">
                {section.title}
              </Title>
              <p className="mt-4 max-w-xl text-lg text-mist">{section.text}</p>
            </section>
          )
        })}
      </main>
      <Footer />
    </>
  )
}
