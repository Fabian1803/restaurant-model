const STEPS = [
  {
    step: "1",
    title: "Elige tus platos",
    desc: "Navega la carta de día o noche y agrega las cantidades que quieras.",
  },
  {
    step: "2",
    title: "Indica entrega o mesa",
    desc: "Selecciona delivery, recojo en tienda o tu número de mesa.",
  },
  {
    step: "3",
    title: "Envía por WhatsApp",
    desc: "El pedido llega ordenado y listo para confirmar directo al WhatsApp del local.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="max-w-xl">
          <span className="text-xs font-bold tracking-wider text-secondary uppercase night:text-accent">
            Rápido y sin comisiones
          </span>
          <h2 className="mt-1 text-xl font-extrabold text-foreground">
            ¿Cómo hacer tu pedido?
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-accent-foreground">
                {item.step}
              </span>
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
