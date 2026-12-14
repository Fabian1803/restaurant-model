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
    <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="py-6 sm:py-10">
        {/* Encabezado directo */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            ¿Cómo hacer tu pedido?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Rápido, directo y sin comisiones en 3 simples pasos.
          </p>
        </div>

        {/* Flujo con línea curva continua conectando los 3 pasos */}
        <div className="relative mt-12">
          {/* Línea curva punteada en escritorio */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-4 left-0 hidden h-28 w-full text-secondary/45 night:text-cta/55 md:block"
          >
            {/* Curva en S conectando Paso 1 -> Paso 2 -> Paso 3 */}
            <path
              d="M 166 64 C 285 6, 385 6, 500 64 C 615 122, 715 122, 834 64"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />
            {/* Flechas sutiles indicando dirección del recorrido */}
            <path
              d="M 326 14 L 338 20 L 327 28"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 662 96 L 674 102 L 663 110"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map(({ number, title, desc, image }, index) => (
              <div
                key={number}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Imagen transparente protagonista + número sutil */}
                <div className="relative flex size-28 items-center justify-center rounded-full bg-background transition-transform duration-300 group-hover:-translate-y-1 sm:size-32">
                  <Image
                    src={image}
                    alt={title}
                    width={116}
                    height={116}
                    className="h-24 w-24 object-contain drop-shadow-sm sm:h-28 sm:w-28"
                  />
                  <span className="absolute top-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-cta font-display text-xs font-extrabold text-cta-foreground shadow-sm">
                    {number}
                  </span>
                </div>

                {/* Título y descripción directa */}
                <h3 className="mt-5 font-display text-base font-extrabold text-foreground sm:text-lg">
                  {title}
                </h3>
                <p className="mt-1.5 max-w-[240px] text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>

                {/* Conector vertical punteado solo en móvil */}
                {index < STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-6 h-8 border-l-2 border-dashed border-secondary/45 night:border-cta/55 md:hidden"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
