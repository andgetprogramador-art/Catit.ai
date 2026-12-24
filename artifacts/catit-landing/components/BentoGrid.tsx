import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  FlaskConical,
  LockKeyhole,
  Package,
  Sparkles,
} from "lucide-react";

import { siteConfig, type FeatureIcon } from "@/utils/siteConfig";

function explorarHref(featureId: string) {
  if (featureId === "custom-development") {
    return "/?tipo=medida#configurador";
  }
  return featureId === "own-products"
    ? "#productos"
    : "#innovacion";
}

const featureIcons = {
  code: Code2,
  package: Package,
  flask: FlaskConical,
  brain: BrainCircuit,
  cpu: Cpu,
  gamepad: Sparkles,
} satisfies Record<FeatureIcon, typeof Code2>;

const accentStyles = {
  cyan: {
    icon: "bg-cyan-400/10 text-cyan-300",
    glow: "group-hover:shadow-[0_0_35px_rgba(53,224,208,0.09)]",
    label: "text-cyan-300",
  },
  teal: {
    icon: "bg-teal-400/10 text-teal-300",
    glow: "group-hover:shadow-[0_0_35px_rgba(45,212,191,0.09)]",
    label: "text-teal-300",
  },
  violet: {
    icon: "bg-violet-400/10 text-violet-300",
    glow: "group-hover:shadow-[0_0_35px_rgba(167,139,250,0.09)]",
    label: "text-violet-300",
  },
} as const;

export default function BentoGrid() {
  return (
    <div className="space-y-8">
      <section id="soluciones" className="scroll-mt-24">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow mb-3">
            {siteConfig.sections.solutions.eyebrow}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {siteConfig.sections.solutions.title}
          </h2>

          <p className="mt-4 leading-relaxed text-catit-muted">
            {siteConfig.sections.solutions.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.features.map((feature) => {
            const Icon = featureIcons[feature.icon];
            const styles = accentStyles[feature.accent];

            return (
              <article
                key={feature.id}
                id={
                  feature.id === "own-products"
                    ? "productos"
                    : feature.id === "innovation-lab"
                      ? "innovacion"
                      : undefined
                }
                className={`glass-card group relative flex min-h-[330px] scroll-mt-24 flex-col overflow-hidden p-6 ${styles.glow}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-catit-primary/5 blur-3xl transition-all duration-500 group-hover:bg-catit-primary/10"
                />

                <div className="relative mb-8 flex items-start justify-between">
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${styles.icon}`}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <span
                    className={`text-[9px] font-bold tracking-[0.16em] ${styles.label}`}
                  >
                    {feature.eyebrow}
                  </span>
                </div>

                <div className="relative flex-1">
                  <h3 className="text-xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-catit-muted">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {feature.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[10px] text-catit-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={explorarHref(feature.id)}
                  className="relative mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-catit-primary"
                >
                  Explorar
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* INNOVATION LAB */}
      <section className="glass-panel overflow-hidden rounded-card border-dashed p-6 md:p-8">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-catit-primary" />
              <p className="eyebrow">
                {siteConfig.sections.innovation.eyebrow}
              </p>
            </div>

            <h3 className="text-2xl font-bold text-white md:text-3xl">
              {siteConfig.sections.innovation.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-catit-muted">
              {siteConfig.sections.innovation.description}
            </p>
          </div>

          <span className="w-fit rounded-full border border-catit-primary/20 bg-catit-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-catit-primary">
            EXPLORACIÓN ACTIVA
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {siteConfig.innovation.map((item) => {
            const Icon =
              item.icon === "brain" ? BrainCircuit : Cpu;

            return (
              <article
                key={item.id}
                className="relative overflow-hidden rounded-2xl border border-slate-300/80 dark:border-white/10 bg-black/20 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.06] text-catit-muted">
                    <Icon size={21} />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-bold tracking-wider text-catit-muted">
                    <LockKeyhole size={11} />
                    PRÓXIMAMENTE
                  </span>
                </div>

                <h4 className="mt-5 font-semibold text-white">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-catit-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
