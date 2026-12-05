# Project memory

## Product intent & audience

- Sitio web (Next.js + TypeScript + Tailwind) para la startup personal de Angel Ccuno Flores: landing + cotizador de proyectos + aviso de privacidad.
- Flujo principal: landing → cotizador (ProjectConfigurator) → contacto con datos del cliente (envío directo a Formspree).
- MVP actual: Landing, Cotizador, Aviso de privacidad y Mascota. Login y Dashboard quedaron oficialmente pospuestos a una Fase 2 (los mensajes de la mascota para login ya existen).

## Brand personality & voice

- Tono amigable y cercano en español; la mascota habla con mensajes de confianza ("¡No te preocupes, tus datos están seguros!").
- Privacidad como principio: eliminados datos personales reales (nombre, correo UNSA, teléfono); placeholders genéricos ("Ej. Juan Pérez", "tu@correo.com").

## Visual design & UX direction

- Espaciado basado en proporción áurea (1.618) como subconjunto `golden` en `tailwind.config.js` (NO sobrescribir `spacing` estándar).
- Grid asimétrico: `grid-cols-[1fr_1.618fr]` (ej. texto 1.618 / mascota 1).
- Tipografía (máx. 3): Space Grotesk (títulos), Inter (lectura), JetBrains Mono (números/código). Escala áurea en globals; H1 `text-balance`, mayor que H2.
- Un único radio de borde en toda la app; inputs con fondo resaltado, borde visible, foco claro.
- Mascota `<Mascot />`: solo global en `layout.tsx`, fija abajo-derecha, flotación suave, tooltip contextual por sección (IntersectionObserver), toggle ocultar/mostrar.
- Contraste WCAG AA/AAA; overlays oscuros (`bg-black/50`) o `backdrop-blur` sobre imágenes.

## Decisions, constraints & rationale

- Formspree cableado como constante directa en el componente de contacto: endpoint `https://formspree.io/f/moedwzjd` (público por diseño, no requiere env var). Flujo completo: envío, borrador local, mensajes de éxito/error.
- Variables de entorno no necesarias para el sitio actual. Cliente de Supabase existe pero no se usa; cuando se use, definir `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `.env.local` (ya excluido de Git).
- Estado de código verificado: compila en producción y pasa typecheck de TypeScript sin errores; sin datos personales en el código.
- Build con webpack (Turbopack falla en esta plataforma); `next` no está en el PATH — ejecutar vía node con ruta local; dependencias del workspace se reinstalan con el lockfile existente (`--no-lockfile` falló).
- Este workspace no es repo Git ni tiene remoto GitHub: el push debe hacerse conectando el repositorio desde el panel del proyecto o por el usuario; commits locales se pierden al terminar el turno.

## Open questions & assumptions

- Fase 2: crear Login y Dashboard aplicando el sistema áureo + mascota (mensajes de mascota para login ya listos).
- Imagen de la mascota sigue siendo placeholder; pendiente definir personaje final y su GIF/SVG.
- Nombre real de la startup por confirmar (usado en el mensaje de bienvenida de la mascota).
- Pendiente por parte del usuario: conectar el proyecto a un repositorio GitHub para el despliegue.