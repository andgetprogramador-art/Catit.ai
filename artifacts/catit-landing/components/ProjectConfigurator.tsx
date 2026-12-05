"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type SyntheticEvent,
} from "react";
import Link from "next/link";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/moedwzjd";
const DRAFT_KEY = "catit-project-quote-v1";

const NEED_OPTIONS = [
  "Un sistema a la medida para mi operación",
  "Una app móvil",
  "Modernizar o reemplazar un sistema que ya tengo",
  "Integrar sistemas que hoy no se hablan",
  "Todavía lo estoy definiendo",
];

const TIMELINE_OPTIONS = [
  "Menos de 1 mes",
  "De 1 a 3 meses",
  "De 4 a 6 meses",
  "Más de 6 meses",
];

const BUDGET_OPTIONS = [
  "$5 – $10 /mes",
  "$10 – $15 /mes",
  "$15 – $20 /mes",
  "Más de $20 /mes",
];

type ContactField = "fullName" | "email" | "phone" | "company";

type ContactDetails = Record<ContactField, string>;

type QuoteDraft = {
  version: 1;
  formStep: number;
  contact: ContactDetails;
  needs: string[];
  timeline: string;
  monthlyBudget: string;
};

const EMPTY_CONTACT: ContactDetails = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
};

const EMPTY_DRAFT: QuoteDraft = {
  version: 1,
  formStep: 0,
  contact: EMPTY_CONTACT,
  needs: [],
  timeline: "",
  monthlyBudget: "",
};

type ProjectConfiguratorProps = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

const draftListeners = new Set<() => void>();

function subscribeToDraft(listener: () => void) {
  draftListeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    draftListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

function getDraftSnapshot() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(DRAFT_KEY);
  } catch {
    return null;
  }
}

function getServerDraftSnapshot() {
  return null;
}

function notifyDraftListeners() {
  draftListeners.forEach((listener) => listener());
}

function parseQuoteDraft(value: string | null): QuoteDraft | null {
  if (!value) return null;
  try {
    const parsed: unknown = JSON.parse(value);
    return isQuoteDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function hasQuoteContent(draft: QuoteDraft) {
  return (
    draft.formStep > 0 ||
    Object.values(draft.contact).some((value) => value.trim().length > 0) ||
    draft.needs.length > 0 ||
    draft.timeline.length > 0 ||
    draft.monthlyBudget.length > 0
  );
}

const CONTACT_FIELDS: {
  key: ContactField;
  label: string;
  type: string;
  placeholder: string;
  autoComplete: string;
  error: string;
}[] = [
  {
    key: "fullName",
    label: "Nombre completo",
    type: "text",
    placeholder: "Ej. Juan Pérez",
    autoComplete: "name",
    error: "Escribe tu nombre completo.",
  },
  {
    key: "email",
    label: "Correo electrónico",
    type: "email",
    placeholder: "tu@correo.com",
    autoComplete: "email",
    error: "Escribe un correo electrónico válido.",
  },
  {
    key: "phone",
    label: "Número de teléfono o WhatsApp",
    type: "tel",
    placeholder: "+51 999 999 999",
    autoComplete: "tel",
    error: "Incluye el código de país, por ejemplo +51 999 999 999.",
  },
  {
    key: "company",
    label: "Nombre de la empresa",
    type: "text",
    placeholder: "Ej. Nombre de tu empresa",
    autoComplete: "organization",
    error: "Escribe el nombre de tu empresa.",
  },
];

function isQuoteDraft(value: unknown): value is QuoteDraft {
  if (typeof value !== "object" || value === null) return false;

  const draft = value as Partial<QuoteDraft>;
  const contact = draft.contact;

  return (
    draft.version === 1 &&
    typeof draft.formStep === "number" &&
    Number.isInteger(draft.formStep) &&
    draft.formStep >= 0 &&
    draft.formStep <= 4 &&
    typeof contact?.fullName === "string" &&
    typeof contact.email === "string" &&
    typeof contact.phone === "string" &&
    typeof contact.company === "string" &&
    Array.isArray(draft.needs) &&
    draft.needs.every((need) => typeof need === "string") &&
    typeof draft.timeline === "string" &&
    typeof draft.monthlyBudget === "string"
  );
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function isValidInternationalPhone(phone: string) {
  const normalizedPhone = phone.trim().replace(/[^\d+]/g, "");
  return /^\+[1-9]\d{7,14}$/.test(normalizedPhone);
}

export function ProjectConfigurator({
  isOpen,
  onOpen,
  onClose,
}: ProjectConfiguratorProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const storedDraftValue = useSyncExternalStore(
    subscribeToDraft,
    getDraftSnapshot,
    getServerDraftSnapshot,
  );
  const storedDraft = parseQuoteDraft(storedDraftValue);
  const [draftOverride, setDraftOverride] = useState<QuoteDraft | null>(null);
  const [draftCleared, setDraftCleared] = useState(false);
  const [touchedFields, setTouchedFields] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [draftSaveError, setDraftSaveError] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const draft = draftOverride ?? storedDraft ?? EMPTY_DRAFT;
  const { formStep, contact, needs: selectedNeeds } = draft;
  const selectedTimeline = draft.timeline;
  const selectedBudget = draft.monthlyBudget;
  const hasDraftContent = hasQuoteContent(draft);
  const hasSavedDraft = !draftCleared && hasDraftContent;
  const contactValidity: Record<ContactField, boolean> = {
    fullName: contact.fullName.trim().length > 0,
    email: isValidEmail(contact.email),
    phone: isValidInternationalPhone(contact.phone),
    company: contact.company.trim().length > 0,
  };
  const isContactValid = Object.values(contactValidity).every(Boolean);
  const firstName = contact.fullName.trim().split(/\s+/)[0] ?? "";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const saveDraft = (nextDraft: QuoteDraft) => {
    setDraftOverride(nextDraft);
    setDraftCleared(false);
    try {
      if (hasQuoteContent(nextDraft)) {
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify(nextDraft));
      } else {
        window.localStorage.removeItem(DRAFT_KEY);
      }
      notifyDraftListeners();
      setDraftSaveError(false);
    } catch {
      setDraftSaveError(true);
    }
  };

  const markContactFieldTouched = (field: ContactField) => {
    setTouchedFields((current) => ({ ...current, [field]: true }));
  };

  const updateContactField = (field: ContactField, value: string) => {
    saveDraft({
      ...draft,
      contact: { ...draft.contact, [field]: value },
    });
    setSubmissionStatus("idle");
  };

  const toggleNeed = (need: string) => {
    saveDraft({
      ...draft,
      needs: selectedNeeds.includes(need)
        ? selectedNeeds.filter((item) => item !== need)
        : [...selectedNeeds, need],
    });
    setSubmissionStatus("idle");
  };

  const resetDraft = () => {
    setDraftOverride(EMPTY_DRAFT);
    setDraftCleared(true);
    setTouchedFields({});
    setSubmissionStatus("idle");
    try {
      window.localStorage.removeItem(DRAFT_KEY);
      notifyDraftListeners();
      setDraftSaveError(false);
    } catch {
      setDraftSaveError(true);
    }
  };

  const closeWizard = () => {
    if (submissionStatus === "success") resetDraft();
    onClose();
  };

  const openWizard = () => {
    if (submissionStatus === "success") resetDraft();
    setSubmissionStatus("idle");
    onOpen();
  };

  const continueToNextStep = () => {
    if (formStep === 0) {
      setTouchedFields({
        fullName: true,
        email: true,
        phone: true,
        company: true,
      });
      if (!isContactValid) return;
    }

    if (formStep === 1 && selectedNeeds.length === 0) return;
    if (formStep === 2 && !selectedTimeline) return;
    if (formStep === 3 && !selectedBudget) return;

    saveDraft({ ...draft, formStep: Math.min(4, formStep + 1) });
  };

  const submitForm = async () => {
    if (
      submissionStatus === "sending" ||
      !isContactValid ||
      selectedNeeds.length === 0 ||
      !selectedTimeline ||
      !selectedBudget
    ) {
      return;
    }

    setSubmissionStatus("sending");

    const datos = {
      nombreCompleto: contact.fullName.trim(),
      correoElectronico: contact.email.trim(),
      telefono: contact.phone.trim(),
      empresa: contact.company.trim(),
      necesidades: selectedNeeds,
      plazo: selectedTimeline,
      presupuestoMensual: selectedBudget,
      aceptaPoliticaDePrivacidad: true,
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(datos),
      });

      if (!response.ok) throw new Error("No se pudo enviar la solicitud");

      try {
        window.localStorage.removeItem(DRAFT_KEY);
        notifyDraftListeners();
        setDraftCleared(true);
        setDraftSaveError(false);
      } catch {
        setDraftSaveError(true);
      }
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  };

  const stepTitle =
    formStep === 0
      ? "Información de contacto"
      : formStep === 1
        ? `Hola, ${firstName}: ¿Qué necesitas construir o resolver?`
        : formStep === 2
          ? "¿Para cuándo lo necesitas operando?"
          : formStep === 3
            ? "¿Cuál es el presupuesto definido?"
            : "Política de privacidad";

  const progressSegments = formStep === 4 ? 5 : formStep;

  const canContinue =
    formStep === 0
      ? isContactValid
      : formStep === 1
        ? selectedNeeds.length > 0
        : formStep === 2
          ? Boolean(selectedTimeline)
          : formStep === 3
            ? Boolean(selectedBudget)
            : true;

  const handleDialogCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    closeWizard();
  };

  return (
    <>
      <section id="configurador" className="px-golden-2 pb-golden-6 pt-golden-4">
        <div className="mx-auto max-w-3xl rounded-xl border border-border bg-surface px-golden-3 py-golden-5 text-center shadow-xl md:px-golden-5">
          <p className="mb-golden-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Cotizador guiado
          </p>
          <h2 className="font-display text-balance mb-golden-2 text-3xl font-bold md:text-4xl">
            Cuéntanos qué necesitas, sin tecnicismos.
          </h2>
          <p className="mx-auto mb-golden-3 max-w-xl text-muted">
            Responde unas preguntas breves para que podamos entender tu idea y
            preparar una primera conversación.
          </p>
          <button
            type="button"
            onClick={openWizard}
            className="rounded-full bg-primary px-golden-3 py-golden-2 font-bold text-[#10141a] transition-transform hover:scale-105"
          >
            {hasSavedDraft ? "Retomar mi cotización" : "Empezar cotización"}
          </button>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-label="Cuestionario de cotización de CAtiT.ai"
        onCancel={handleDialogCancel}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-background p-0 text-text backdrop:bg-black/70"
      >
        <div className="flex h-full min-h-0 w-full flex-col bg-background">
          <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-5 py-4">
            <button
              type="button"
              onClick={() =>
                saveDraft({ ...draft, formStep: Math.max(0, formStep - 1) })
              }
              disabled={formStep === 0 || submissionStatus === "success"}
              aria-label="Volver al paso anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-3xl text-muted transition-colors hover:text-text disabled:cursor-not-allowed disabled:opacity-30"
            >
              ‹
            </button>
            <span className="text-sm font-semibold text-muted">
              {formStep} de 4
            </span>
            <button
              type="button"
              onClick={closeWizard}
              aria-label="Cerrar cuestionario"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-2xl text-muted transition-colors hover:text-text"
            >
              ×
            </button>
          </header>

          <main className="min-h-0 flex-1 overflow-y-auto px-5 pb-8">
            <div className="mx-auto w-full max-w-2xl">
              <div
                className="mb-8 flex gap-2"
                role="progressbar"
                aria-label={`Progreso del cuestionario: ${formStep} de 4`}
                aria-valuemin={0}
                aria-valuemax={4}
                aria-valuenow={formStep}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      index < progressSegments ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </div>

              {submissionStatus === "success" ? (
                <section
                  aria-live="polite"
                  className="animate-fade-in rounded-3xl border border-border bg-surface px-6 py-10 text-center"
                >
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-3xl text-primary"
                  >
                    ✓
                  </div>
                  <h1 className="mb-3 text-2xl font-bold">
                    ¡Gracias, {firstName}!
                  </h1>
                  <p className="mb-4 text-muted">
                    Recibimos tu información. El equipo de CAtiT.ai la revisará
                    para preparar una primera conversación.
                  </p>
                  <p className="text-sm text-muted">
                    Próximo paso: te contactaremos por correo o teléfono para
                    coordinar una revisión de tu proyecto.
                  </p>
                </section>
              ) : (
                <section key={formStep} className="animate-fade-in">
                  {formStep === 1 && (
                    <p className="mb-3 text-xl font-semibold" aria-hidden="true">
                      ⓘ
                    </p>
                  )}
                  <h1 className="mb-3 text-2xl font-bold leading-snug md:text-3xl">
                    {stepTitle}
                  </h1>

                  {formStep === 0 && (
                    <div className="space-y-5">
                      <p className="text-muted">
                        Usaremos tu información para agendar una revisión y
                        ayudarte a definir el lanzamiento de tu software o app,
                        optimizando tiempo y costo desde el inicio.
                      </p>
                      <p className="text-sm text-muted">
                        Tu avance se guarda en este navegador para que puedas
                        retomarlo si cierras el cuestionario.
                      </p>

                      <div className="space-y-4">
                        {CONTACT_FIELDS.map((field) => {
                          const isValid = contactValidity[field.key];
                          const showError =
                            touchedFields[field.key] && !isValid;

                          return (
                            <div key={field.key}>
                              <label
                                htmlFor={`quote-${field.key}`}
                                className="mb-golden-1 flex items-center justify-between gap-3 text-sm font-semibold"
                              >
                                <span>{field.label}</span>
                                {isValid && (
                                  <span
                                    aria-label="Campo válido"
                                    className="text-base font-bold text-emerald-500"
                                  >
                                    ✓
                                  </span>
                                )}
                              </label>
                              <input
                                id={`quote-${field.key}`}
                                type={field.type}
                                value={contact[field.key]}
                                placeholder={field.placeholder}
                                autoComplete={field.autoComplete}
                                inputMode={
                                  field.key === "phone" ? "tel" : undefined
                                }
                                aria-invalid={Boolean(showError)}
                                aria-describedby={
                                  showError
                                    ? `quote-${field.key}-error`
                                    : undefined
                                }
                                onChange={(event) =>
                                  updateContactField(
                                    field.key,
                                    event.target.value,
                                  )
                                }
                                onBlur={() =>
                                  markContactFieldTouched(field.key)
                                }
                                className={`w-full rounded-xl border bg-background/60 px-golden-2 py-golden-2 text-text placeholder:text-muted/70 focus:border-primary focus:outline-none ${
                                  showError
                                    ? "border-red-500"
                                    : "border-border"
                                }`}
                              />
                              {showError && (
                                <p
                                  id={`quote-${field.key}-error`}
                                  className="mt-2 text-sm text-red-500"
                                >
                                  {field.error}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {formStep === 1 && (
                    <fieldset className="space-y-3">
                      <legend className="mb-4 text-muted">
                        Selecciona todas las que apliquen.
                      </legend>
                      {NEED_OPTIONS.map((need) => {
                        const selected = selectedNeeds.includes(need);
                        return (
                          <label
                            key={need}
                            className={`flex cursor-pointer items-start gap-golden-1 rounded-xl border px-golden-2 py-golden-2 transition-colors ${
                              selected
                                ? "border-primary bg-primary/10"
                                : "border-border bg-surface hover:border-primary/60"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleNeed(need)}
                              className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
                            />
                            <span className="text-sm font-medium">{need}</span>
                          </label>
                        );
                      })}
                    </fieldset>
                  )}

                  {formStep === 2 && (
                    <fieldset className="space-y-3">
                      <legend className="sr-only">
                        Selecciona cuándo necesitas tenerlo operando
                      </legend>
                      {TIMELINE_OPTIONS.map((timeline) => (
                        <label
                          key={timeline}
                          className={`flex cursor-pointer items-center gap-golden-1 rounded-xl border px-golden-2 py-golden-2 transition-colors ${
                            selectedTimeline === timeline
                              ? "border-primary bg-primary/10"
                              : "border-border bg-surface hover:border-primary/60"
                          }`}
                        >
                          <input
                            type="radio"
                            name="quote-timeline"
                            value={timeline}
                            checked={selectedTimeline === timeline}
                            onChange={() => {
                              saveDraft({ ...draft, timeline });
                              setSubmissionStatus("idle");
                            }}
                            className="h-5 w-5 accent-primary"
                          />
                          <span className="text-sm font-medium">
                            {timeline}
                          </span>
                        </label>
                      ))}
                    </fieldset>
                  )}

                  {formStep === 3 && (
                    <fieldset className="space-y-3">
                      <legend className="sr-only">
                        Selecciona tu presupuesto mensual
                      </legend>
                      {BUDGET_OPTIONS.map((budget) => (
                        <label
                          key={budget}
                          className={`flex cursor-pointer items-center gap-golden-1 rounded-xl border px-golden-2 py-golden-2 transition-colors ${
                            selectedBudget === budget
                              ? "border-primary bg-primary/10"
                              : "border-border bg-surface hover:border-primary/60"
                          }`}
                        >
                          <input
                            type="radio"
                            name="quote-monthly-budget"
                            value={budget}
                            checked={selectedBudget === budget}
                            onChange={() => {
                              saveDraft({ ...draft, monthlyBudget: budget });
                              setSubmissionStatus("idle");
                            }}
                            className="h-5 w-5 accent-primary"
                          />
                          <span className="text-sm font-medium">{budget}</span>
                        </label>
                      ))}
                    </fieldset>
                  )}

                  {formStep === 4 && (
                    <div className="space-y-5">
                      <p className="leading-relaxed text-muted">
                        Al pulsar “Enviar” aceptas que tu información sea
                        enviada a CAtiT.ai, cuyo uso de datos se rige por su
                        política de privacidad. CAtiT.ai y sus socios usarán la
                        información conforme a sus respectivas políticas,
                        incluyendo el autocompletado de formularios de contacto.
                      </p>
                      <p className="text-sm text-muted">
                        La solicitud se envía mediante Formspree. El borrador
                        guardado en este navegador se elimina cuando la
                        solicitud se envía correctamente.
                      </p>
                      <div className="flex flex-col gap-3 border-t border-border pt-5 text-sm font-semibold">
                          <Link
                          href="/privacidad"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline underline-offset-4"
                        >
                          Ver la política de privacidad de CAtiT.ai
                          </Link>
                        <Link
                          href="/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline underline-offset-4"
                        >
                          Visitar la página de inicio de CAtiT.ai
                        </Link>
                      </div>
                      {submissionStatus === "error" && (
                        <p role="alert" className="text-sm text-red-500">
                          No se pudo enviar tu solicitud. Inténtalo de nuevo;
                          conservamos tus respuestas.
                        </p>
                      )}
                    </div>
                  )}
                </section>
              )}
            </div>
          </main>

          <footer className="border-t border-border bg-surface/95 px-5 py-4">
            <div className="mx-auto w-full max-w-2xl">
              {submissionStatus === "success" ? (
                <button
                  type="button"
                  onClick={closeWizard}
                  className="w-full rounded-xl bg-primary px-5 py-3.5 font-bold text-[#10141a] transition-opacity hover:opacity-90"
                >
                  Volver a CAtiT.ai
                </button>
              ) : formStep === 4 ? (
                <button
                  type="button"
                  onClick={submitForm}
                  disabled={submissionStatus === "sending"}
                  className="w-full rounded-xl bg-primary px-5 py-3.5 font-bold text-[#10141a] transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
                >
                  {submissionStatus === "sending" ? "Enviando..." : "Enviar"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={continueToNextStep}
                  disabled={!canContinue}
                  className="w-full rounded-xl bg-primary px-5 py-3.5 font-bold text-[#10141a] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Continuar
                </button>
              )}
              {draftSaveError && (
                <p role="status" className="mt-2 text-center text-xs text-red-500">
                  El navegador no pudo actualizar el borrador. Puede que tus
                  respuestas no se guarden correctamente en este dispositivo.
                </p>
              )}
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
