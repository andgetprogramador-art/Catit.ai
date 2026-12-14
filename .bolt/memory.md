# Project memory

## Product intent & audience

- Sitio web (Next.js + TypeScript + Tailwind) para la startup personal de Angel Ccuno Flores: landing + cotizador de proyectos + aviso de privacidad.
- Flujo principal: landing → cotizador (ProjectConfigurator) → contacto con datos del cliente (envío directo a Formspree).
- MVP actual: Landing, Cotizador, Aviso de privacidad y Mascota. Login y Dashboard pospuestos a Fase 2 (mensajes de mascota para login ya existen).
- La startup opera como **CAtiT.ai**; la mascota se llama **TARKY** y es el "compañero contextual" del landing.

## Brand personality & voice

- TARKY: ingenioso, cercano, curioso y tecnológico. Inteligencia sin arrogancia, humor sutil, no asistente comercial insistente.
- Tono amigable en español; mensajes de confianza y privacidad ("¡No te preocupes, tus datos están seguros!").
- Privacidad como principio: solo placeholders genéricos, sin datos personales reales.

## Visual design & UX direction

- Espaciado con proporción áurea (1.618) como subconjunto `golden` en `tailwind.config.js` (NO sobrescribir `spacing` estándar).
- Grid asimétrico `grid-cols-[1fr_1.618fr]`; tipografía: Space Grotesk (títulos), Inter (lectura), JetBrains Mono (números). Escala áurea en globals; H1 `text-balance`.
- Un único radio de borde; inputs con fondo resaltado, borde visible y foco claro.
- TARKY (`MascotStage.tsx`): fijo abajo-derecha, recibe props contextuales (mensaje, visibilidad, mood) opcionales — compatible con uso anterior.
- Estados visuales por CSS: `idle` (flote), `exploring` (inclinación), `thinking`, `greeting`/`excited` (reutilizan `mascot-jump`); todos respetan `prefers-reduced-motion`. No modificar la imagen de TARKY ni su ruta de recursos.
- Burbuja contextual: una sola bienvenida automática; después solo abre al clic. No tapar textos/botones, sin saltos de layout, adaptada en móvil. Accesible por teclado con ARIA; sin controles interactivos anidados.
- Contraste WCAG AA/AAA; overlays `bg-black/50` o `backdrop-blur` sobre imágenes.

## Decisions, constraints & rationale

- **Arquitectura TARKY (v1.0)**: `app/page.tsx` es el controlador contextual (estados `isTarkyMessageOpen`, `activeSection`, `tarkyMessage`, `tarkyMood`); `MascotStage.tsx` solo renderiza/animar/interacción. `utils/tarkyMessages.ts` centraliza mensajes (editables sin tocar lógica); `hooks/useActiveSection.ts` usa un solo IntersectionObserver con desconexión al desmontar y fallback por scroll.
- Secciones con IDs reales verificados: `inicio`, `soluciones`, `productos`, `innovacion`, `contacto` — no inventar IDs.
- NO MODIFICAR: `Sidebar.tsx` (enlace "Hablemos" con `href="#contacto"` y `handleNavigation("contacto")` intacto), `ProjectConfigurator.tsx` (TARKY no interfiere con el cotizador), estructura del Hero/BentoGrid/contacto/footer ni el estado `isQuoteOpen`.
- Sin dependencias nuevas instaladas para TARKY.
- Formspree cableado como constante directa en el componente de contacto (endpoint público por diseño, no requiere env var). Flujo completo: envío, borrado local, mensajes de éxito/error.
- Variables de entorno no necesarias actualmente. Cliente de Supabase existe pero sin uso; cuando se use, definir `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `.env.local` (excluido de Git).
- Estado verificado: typecheck y build de producción (webpack) sin errores; sin datos personales en el código.
- Build con webpack (Turbopack falla en esta plataforma); `next` no está en el PATH — ejecutar vía node con ruta local; reinstalar dependencias con el lockfile existente.
- Este workspace no es repo Git ni tiene remoto GitHub: conectar el repositorio desde el panel del proyecto o por el usuario; commits locales se pierden al terminar el turno.

## Open questions & assumptions

- Fase 2: Login y Dashboard aplicando el sistema áureo + mascota (mensajes de mascota para login ya listos).
- Imagen de TARKY sigue siendo placeholder; pendiente definir personaje final y su GIF/SVG.
- Pendiente por parte del usuario: conectar el proyecto a un repositorio GitHub para el despliegue.