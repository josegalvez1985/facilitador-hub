---
name: documentar-cambios
description: 'Dónde y cómo se documenta cada tipo de cambio en facilitadores (README.md, sql/README.md, AGENTS.md, docs/manual-usuario.md, encabezados de los .sql y de src/facilitadores/*.ts), con fechas y el porqué. Usar al terminar un port, endpoint, pantalla o decisión, o al redactar notas de versión. No se usan ADRs: las decisiones van en AGENTS.md.'
---

# Documentar cambios

## Dónde va cada cosa

| Cambio | Dónde | Quién |
|---|---|---|
| Página APEX portada o sección nueva | `README.md` → tabla "Modernización de las páginas APEX" + su subsección; `AGENTS.md` → "Pages done so far" (en inglés) | technical-writer / sesión principal |
| Endpoint nuevo o cambiado | `sql/README.md` (método, ruta, cabeceras, parámetros, respuesta, errores) + encabezado del `.sql` | backend-developer / api-specialist |
| Script SQL nuevo que hay que correr | `README.md` → "Solución de problemas" (fila "Falta publicar…") | technical-writer |
| Decisión del usuario o regla nueva | `AGENTS.md`, junto a la regla que afecta (skill `registrar-decision`) | sesión principal |
| Lo que ve o hace el facilitador | `docs/manual-usuario.md` + `npm run manual` (nunca editar `manual.ts`) | manual-writer |
| Publicación, APK, AAB, Pages, DNS | `README.md` → "Instalación en celulares" | devops-engineer |
| Agentes y skills | `CLAUDE.md` (tablas), `README.md` → "Trabajar con Claude Code" | sesión principal |
| Por qué un archivo es como es | Comentario de cabecera (`src/facilitadores/<area>.ts`, `sql/<area>_app_ethos.sql`) | quien lo cambia |

No crear archivos de documentación nuevos (ni ADRs) sin pedido.

## Estilo
- `README.md`, `sql/README.md`: español, directo, con "vos" como el resto del repo. `AGENTS.md`: inglés, la regla primero y después el motivo.
- Manual: para facilitadores, sin tecnicismos (lo resuelve manual-writer).
- Fechas absolutas `dd/mm/aaaa`; si viene de un pedido, "by the user's decision (dd/mm/aaaa)" en `AGENTS.md`.
- El porqué de cada decisión y la alternativa descartada si alguien podría "arreglarla" sin querer. Las historias (qué había antes y por qué se cambió, como lo de `mis-facturas`) no se borran.
- Enlaces relativos a archivos del repo; código y objetos entre backticks; tablas para listas de endpoints y archivos.
- El producto se escribe "facilitadores", sin punto final.

## Verificación
- Cada ruta, comando, paquete, endpoint y nombre de archivo existe (`Glob`/`Grep`).
- Nada de valores secretos: solo el nombre de la variable y para qué sirve.
- Si cambia una convención que repiten agentes o skills de `.claude/`, actualizarlos en el mismo cambio (regla de `AGENTS.md`).
