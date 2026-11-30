---
name: validar-cambios
description: 'Qué validaciones se corren en facilitadores antes de entregar (npm run typecheck + ESLint de los archivos cambiados; tests solo si el usuario los pidió), qué no se puede verificar desde acá (los .sql, el flujo contra ORDS real, el APK) y cómo reportarlo con honestidad. Usar al terminar cualquier cambio de código, antes de entregar o de pedir un push.'
---

# Validar un cambio

Hay suite Jest (`__tests__/app.test.tsx`), pero **no se corre ni se escriben tests salvo pedido explícito del usuario**: cuesta demasiados tokens.

## Validación de siempre
Correr en primer plano, sin pipes que oculten la salida, y reportar el resultado real:

| Paso | Comando | Notas |
|---|---|---|
| Tipos | `npm run typecheck` | `tsc --noEmit`; el CI (web.yml y apk.yml) corta si falla |
| Lint de lo cambiado | `npx eslint <archivos .ts/.tsx cambiados>` | Preferido a `npm run lint` (recorre todo el repo) |
| Manual | `npm run manual` | Solo si cambió `docs/manual-usuario.md`; `src/facilitadores/manual.ts` va en el mismo cambio |
| Export web | `npm run build:web` | Solo si se tocó configuración de build, `app.json` o `public/` |
| Tests | `npx jest -t "<nombre>"`, después `npm test` | **Solo si el usuario lo pidió** |

Archivos cambiados: `git diff --name-only` y `git ls-files --others --exclude-standard`.

Si algo falla, distinguir **nuevo** (en archivos que el cambio tocó) de **preexistente**. Nunca usar `git stash` ni `git checkout` para comparar: para ver la versión anterior, `git show HEAD:<archivo>`.

## Lo que NO se puede verificar desde acá — decirlo siempre
- **Que un `.sql` compile y funcione**: lo corre el usuario en APEX. Revisarlo leyendo y decirle qué mirar en la salida (`[OK]`, errores de `USER_ERRORS`, cantidad de handlers publicados).
- **El flujo real contra ORDS**: el servidor de desarrollo pega a producción. Leer está bien; crear, editar o borrar registros requiere aprobación explícita.
- **El APK**: solo se prueba instalando el que genera el workflow después del push.

## Pruebas manuales para la entrega
Para cambios de interfaz, dejar al usuario una lista concreta:
- Ruta y pasos, con el resultado esperado.
- APK Android, PWA en el celular y escritorio web; tema claro y oscuro; teclado abierto en formularios.
- Usuario sin facilitador asociado, sin conexión, token vencido ("Tu sesión se cerró"), estado vacío y error.

## Formato del reporte

| Verificación | Resultado |
|---|---|
| `npm run typecheck` | ✅ sin errores / ❌ N errores (nuevos: …) |
| ESLint (archivos) | … |
| Tests | no corridos (no se pidieron) |
| `.sql` | no verificable acá: correr `sql/<archivo>.sql` en APEX y revisar … |
| Manual | pendiente para el usuario: … |

"No verificado" es una respuesta válida. "Pasó" solo si se corrió y se vio la salida.
