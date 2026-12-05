# Project memory

## Product intent & audience

- Sitio web (Next.js + TypeScript + Tailwind) para la startup personal de Angel Ccuno Flores: landing + cotizador de proyectos + aviso de privacidad.
- No existen aún páginas de Login ni Dashboard (el usuario las solicitó; quedan pendientes de crear — la mascota ya tiene mensajes preparados para login).
- Flujo principal: landing → cotizador (ProjectConfigurator) → contacto con datos del cliente.

## Brand personality & voice

- Tono amigable y cercano en español; la mascota habla con mensajes de confianza ("¡No te preocupes, tus datos están seguros!").
- Preocupación por privacidad: se eliminaron datos personales reales (nombre, correo UNSA, teléfono) de placeholders y mensajes de error; se usan ejemplos genéricos.

## Visual design & UX direction

- Sistema de espaciado basado en proporción áurea (1.618): definido como subconjunto `golden` en `tailwind.config.js` (NO sobrescribir el `spacing` estándar — rompe alturas/iconos/gaps existentes).
- Grid asimétrico para secciones principales: `grid-cols-[1fr_1.618fr]` (ej. texto 1.618 / mascota 1).
- Tipografía (máx. 3 fuentes): Space Grotesk (títulos), Inter (lectura), JetBrains Mono (números/código). Escala tipográfica áurea en CSS globals; H1 `text-balance` y claramente mayor que H2.
- Un único radio de borde en toda la app (inputs, tarjetas, botones, modales) — no mezclar.
- Inputs con fondo que resalte sobre el fondo general, borde visible, padding cómodo sin competir con CTAs; estados de enfoque claros.
- Mascota `<Mascot />`: componente global en `layout.tsx` (evitar duplicar en páginas), fija en esquina inferior derecha, animación de flotación suave, tooltip contextual por sección vía IntersectionObserver, con toggle para ocultar/mostrar.
- Cumplir contraste WCAG AA/AAA; usar overlays oscuros (`bg-black/50`) o `backdrop-blur` sobre imágenes.

## Decisions, constraints & rationale

- Espaciado áureo anidado como `golden` para no romper el sistema de espaciado nativo de Tailwind.
- Mascota integrada solo globalmente en layout para evitar duplicación.
- Build: usar webpack (Turbopack falla en esta plataforma); `next` no está en el PATH del paquete — ejecutar vía node con la ruta local; puede requerir reinstalar dependencias del workspace si el directorio se reinicia.
- Los mensajes de la mascota para login están implementados aunque la página no exista aún.

## Open questions & assumptions

- ¿Se crearán las páginas de Login/Dashboard solicitadas? Aplicar el mismo sistema de diseño áureo + mascota cuando existan.
- La imagen de la mascota es un placeholder (búho/robot/geométrico); pendiente definir el personaje final y su GIF/SVG definitivo.
- Nombre real de la startup por confirmar (usado en el mensaje de bienvenida de la mascota).