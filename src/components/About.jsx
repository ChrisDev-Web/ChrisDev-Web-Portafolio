import { useState } from 'react'

const facts = [
  {
    label: 'Qué hago',
    value: 'Desarrollo web, e-commerce, APIs y sistemas a medida.',
  },
  {
    label: 'Tecnologías',
    value: 'React, Laravel, PHP, Python, Django, FastAPI y MySQL.',
  },
  {
    label: 'Ubicación',
    value: 'Los Olivos, Lima, Perú.',
  },
  {
    label: 'Formación',
    value: 'Desarrollo de Software — SENATI.',
  },
]

function Portrait() {
  const [ready, setReady] = useState(false)

  return (
    <div className="aspect-square w-full overflow-hidden rounded-[2rem] bg-nav ring-1 ring-line">
      <img
        src="/SobreMi.png"
        alt="Christhoper Sosa"
        className={ready ? 'size-full object-cover object-center' : 'hidden'}
        onLoad={() => setReady(true)}
        onError={() => setReady(false)}
      />
    </div>
  )
}

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="band scroll-mt-20 border-b border-line px-6 py-20 min-[1360px]:px-10 min-[980px]:py-24"
    >
      <div className="grid items-center gap-10 min-[980px]:grid-cols-2 min-[980px]:gap-12">
        <div className="order-2 mx-auto w-full max-w-sm min-[980px]:order-1 min-[980px]:max-w-[34rem] min-[980px]:justify-self-end">
          <Portrait />
        </div>

        <div className="order-1 w-full min-w-0 min-[980px]:order-2 min-[980px]:pl-4">
          <p className="text-sm font-medium tracking-tight text-blue">Sobre mí</p>
          <h2 className="mt-3 max-w-2xl text-pretty text-4xl font-semibold tracking-tight text-ink min-[980px]:max-w-none min-[980px]:text-5xl">
            Desarrollo soluciones digitales que convierten ideas en proyectos reales.
          </h2>
          <p className="mt-5 text-lg leading-8 text-mist">
            Soy Christhoper Sosa, desarrollador de software Full Stack. Me
            enfoco en crear experiencias web y sistemas que ayudan a los
            negocios a digitalizar sus procesos, mejorar su organización y
            ofrecer una mejor experiencia a sus clientes.
          </p>
          <p className="mt-4 text-lg leading-8 text-mist">
            He participado en el desarrollo de plataformas web, tiendas
            virtuales y sistemas administrativos, trabajando tanto en el
            frontend como en el backend. Me gusta entender cada necesidad,
            encontrar soluciones prácticas y cuidar los detalles técnicos para
            construir productos funcionales, escalables y fáciles de utilizar.
          </p>
          <p className="mt-4 text-lg leading-8 text-mist">
            Mi objetivo es transformar necesidades reales en soluciones
            digitales que aporten valor.
          </p>
          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-line bg-nav p-4"
              >
                <dt className="text-sm font-semibold text-ink">{fact.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-mist">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
