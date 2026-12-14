import Image from "next/image";

const STEPS = [
  {
    number: "1",
    title: "Elige tus platos",
    desc: "Explora la carta y agrega tus favoritos con un toque.",
    image: "/images/icons/step-01.webp",
  },
  {
    number: "2",
    title: "Indica entrega o mesa",
    desc: "Escoge delivery, recojo en local o tu número de mesa.",
    image: "/images/icons/step-02.webp",
  },
  {
    number: "3",
    title: "Envía por WhatsApp",
    desc: "Tu pedido llega ordenado y listo para confirmar al instante.",
    image: "/images/icons/step-03.webp",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="py-4 sm:py-8">
        {/* Encabezado directo */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            ¿Cómo hacer tu pedido?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Rápido, directo y sin comisiones en 3 simples pasos.
          </p>
        </div>

        {/* Flujo con línea curva (escritorio) y timeline vertical centrado (móvil) */}
        <div className="relative mx-auto mt-8 max-w-sm md:mt-12 md:max-w-none">
          {/* Línea curva punteada en escritorio */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-4 left-0 hidden h-28 w-full text-secondary/85 night:text-white/85 md:block"
          >
            {/* Curva en S conectando Paso 1 -> Paso 2 -> Paso 3 */}
            <path
              d="M 166 64 C 285 6, 385 6, 500 64 C 615 122, 715 122, 834 64"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />
            {/* Flechas triangulares rellenas centradas exactamente sobre la curva */}
            <polygon points="324,13 345,20.5 324,28" fill="currentColor" />
            <polygon points="661,100 682,107.5 661,115" fill="currentColor" />
          </svg>

          {/* Línea vertical punteada conectando las imágenes en móvil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-10 left-10 border-l-2 border-dashed border-secondary/45 night:border-cta/55 md:hidden"
          />

          <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
            {STEPS.map(({ number, title, desc, image }) => (
              <div
                key={number}
                className="group relative flex items-center gap-4 text-left md:flex-col md:items-center md:gap-0 md:text-center"
              >
                {/* Imagen a la izquierda en móvil / arriba en escritorio */}
                <div className="relative z-10 flex size-20 shrink-0 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:-translate-y-1 md:size-32">
                  <Image
                    src={image}
                    alt={title}
                    width={116}
                    height={116}
                    className="h-16 w-16 object-contain drop-shadow-sm md:h-28 md:w-28"
                  />
                  <span className="absolute top-0 left-0 flex h-6 w-6 items-center justify-center rounded-full bg-cta font-display text-[11px] font-extrabold text-cta-foreground shadow-sm md:top-1 md:left-1 md:h-7 md:w-7 md:text-xs">
                    {number}
                  </span>
                </div>

                {/* Título y descripción a la derecha en móvil / abajo en escritorio */}
                <div className="min-w-0 md:mt-5">
                  <h3 className="font-display text-base font-extrabold text-foreground sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:mt-1.5 md:max-w-[280px]">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
