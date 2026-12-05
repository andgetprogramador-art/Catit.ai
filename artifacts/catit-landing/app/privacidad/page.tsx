import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso de privacidad | CAtiT.ai",
  description:
    "Información sobre los datos que compartes al solicitar una cotización a CAtiT.ai.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-golden-2 py-golden-4 text-text sm:py-golden-6">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-golden-3 inline-flex rounded-full border border-border px-golden-2 py-golden-1 text-sm font-semibold text-primary transition-colors hover:bg-surface"
        >
          ‹ Volver a CAtiT.ai
        </Link>

        <div className="rounded-xl border border-border bg-surface p-golden-3 shadow-xl sm:p-golden-5">
          <p className="mb-golden-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            CAtiT.ai
          </p>
          <h1 className="font-display text-balance mb-golden-3 text-3xl font-extrabold sm:text-5xl">
            Aviso de privacidad
          </h1>

          <div className="space-y-golden-3 leading-relaxed text-muted">
            <section>
              <h2 className="mb-golden-1 text-lg font-bold text-text">
                Información que compartes
              </h2>
              <p>
                Al completar el cuestionario puedes compartir tu nombre,
                correo electrónico, número de teléfono, empresa, necesidad,
                plazo y presupuesto mensual.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-bold text-text">
                Para qué la usamos
              </h2>
              <p>
                Usaremos tu información para agendar una revisión y ayudarte a
                definir el lanzamiento de tu software o app, optimizando tiempo
                y costo desde el inicio.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-bold text-text">
                Envío y guardado del cuestionario
              </h2>
              <p>
                Al pulsar “Enviar”, la información del cuestionario se remite a
                CAtiT.ai mediante Formspree. Mientras completas el cuestionario,
                el avance se guarda en el almacenamiento local de este navegador
                para que puedas retomarlo. Ese borrador se elimina cuando el
                envío se completa correctamente.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-lg font-bold text-text">
                Uso por CAtiT.ai y sus socios
              </h2>
              <p>
                CAtiT.ai y sus socios usarán la información conforme a sus
                respectivas políticas, incluyendo el autocompletado de
                formularios de contacto.
              </p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
