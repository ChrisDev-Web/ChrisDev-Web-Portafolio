import { whatsappHref } from '../nav'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero scroll-mt-20 border-b border-line px-6 pt-28 pb-16 min-[1360px]:px-10"
    >
      <div className="relative z-10 grid w-full items-center gap-10 min-[980px]:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] min-[980px]:gap-6">
        <div className="max-w-2xl min-[980px]:ml-12">
          <h1 className="text-5xl font-semibold tracking-tight text-ink min-[980px]:text-6xl min-[1180px]:text-7xl">
            Haz que tu negocio llegue más lejos.
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-8 text-mist">
            Lleva tu negocio al siguiente nivel con una presencia digital
            profesional. Creo páginas web, e-commerce y sistemas a medida para
            que trabajes mejor y tus clientes te encuentren fácilmente.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-md bg-blue px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              Contáctame
            </a>
            <a
              href="#servicios"
              className="inline-flex rounded-md border border-line bg-nav px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:border-blue hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              Servicios
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="aspect-square w-80 overflow-hidden rounded-full ring-1 ring-line min-[980px]:w-[min(100%,34rem)]">
            <img
              src="/Inicio.png"
              alt="Christhoper Sosa"
              className="size-full object-cover object-[center_22%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
