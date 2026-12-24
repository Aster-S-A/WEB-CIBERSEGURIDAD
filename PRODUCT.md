# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Todo el personal de ASTER S.A., de cualquier área y sucursal, sin perfil técnico. Llegan con un problema concreto (una impresora, una contraseña, un correo raro) y quieren saber a quién pedírselo, o necesitan avisar de un incidente de seguridad. Las áreas técnicas (Hardware y Redes, Gestión Infra, Grupo de Internet, Desarrollo) la consultan como referencia de reparto de responsabilidades, pero no son el público principal.

## Product Purpose
Página interna del SOC (Centro de Operaciones de Ciberseguridad) de ASTER S.A. que explica qué hace el equipo y qué no hace, orienta a cada persona hacia el área correcta para cada tipo de petición, y dice cómo avisar de un incidente. Funciona si:
- hay menos consultas mal dirigidas (cada cosa se pide al área correcta);
- los incidentes se avisan antes;
- el personal entiende qué hace Ciberseguridad;
- mejoran los hábitos básicos (contraseñas únicas, doble factor, actualizar).

## Positioning
No es una web corporativa ni un manual de seguridad. Es una guía de reparto de responsabilidades propia de ASTER: reparte las peticiones entre sus áreas reales (nombres, papeles y límites del equipo), algo que ninguna página genérica de ciberseguridad puede copiar.

## Operating Context
- Se sirve dentro de la red de la empresa desde el servidor `atlas`, con nginx y una política CSP estricta.
- Es un sitio estático: el resultado de la compilación (`kit/sitio/`) se versiona en el repositorio, porque `atlas` no tiene Node.
- Se consulta de forma puntual y con prisa, en equipos de oficina y también en móvil.

## Capabilities and Constraints
- Contenido en español, en `app/src/datos.js`; buscador por texto libre sobre el directorio de áreas.
- Sin recursos externos: fuentes (Ubuntu y Ubuntu Mono), imágenes, vídeo y scripts autoalojados; sin CDN, Google Fonts ni analytics (CSP `default-src 'none'` con excepciones solo para el propio origen).
- Sin estilos ni scripts en línea.
- Terminología: «Ciberseguridad» es el equipo; las áreas son Hardware y Redes, Gestión Infra, Grupo de Internet y Desarrollo.
- Sin decidir: correo y teléfono de contacto (`CORREO` y `TELEFONO` vacíos en `kit/.env`); el reparto exacto de áreas está pendiente de confirmar con el equipo.

## Brand Commitments
Identidad de ASTER S.A.: logo oficial y su cian como color de marca. El nombre del equipo es «SOC (Centro de Operaciones de Ciberseguridad) de ASTER S.A.».

## Evidence on Hand
- Logo de ASTER en `app/src/assets/logo-aster.png`.
- Vídeo «¿Qué es la ciberseguridad?» en `app/public/video/` (autor y licencia sin confirmar).
- Dos ilustraciones en `app/src/assets/` (`que-es.webp`, `buenas-practicas.webp`), licencia sin confirmar.
- Textos de referencia: Cisco y Ufinet, reescritos con palabras propias y enlazados en el pie.
- No hay testimonios, métricas ni datos de uso; no inventarlos.

## Product Principles
1. Orientar antes que explicar: quien llega con un problema encuentra a quién pedírselo en segundos.
2. Lenguaje llano: ninguna persona necesita saber qué es una DMZ para usar la página.
3. En un incidente, el contacto real y los primeros pasos deben estar siempre a mano.
4. Todo es propio y autoalojado: nada depende de servicios de terceros.
5. Decir con claridad lo que Ciberseguridad no hace, para que nadie espere otra cosa.
