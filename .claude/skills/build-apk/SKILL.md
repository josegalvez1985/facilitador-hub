---
name: build-apk
description: 'Cuándo hace falta un APK nuevo de facilitadores y cómo se obtiene (GitHub Actions apk.yml → release apk-latest, o EAS a mano), con la firma, el versionCode y el AAB de Google Play. Usar cuando el usuario pida "genera el apk", "compila el apk", "build de Android" o "hace falta reinstalar", o al agregar un módulo nativo. No publica nada sin aprobación.'
---

# APK de facilitadores

El APK lleva el JS **adentro** (no es una cáscara que abre la web): todo cambio de `src/` llega a los teléfonos solo con un APK nuevo instalado encima. La PWA (https://facilitadoresfc.online) se actualiza sola con el push.

Fuente de verdad: README → *Instalación en celulares* y los comentarios de `.github/workflows/apk.yml`.

## 0. ¿Hace falta de verdad?
- **Siempre que se quiera que el APK tenga un cambio de `src/`**: lo compila solo el workflow en cada push a `main` que toque algo más que `.md`, `sql/`, `docs/` o `__tests__/`.
- **Imprescindible** (los usuarios tienen que reinstalar) cuando se agregó o actualizó un módulo nativo (`npx expo install` de `expo-*` nativos, `react-native-webview`…), cambió `app.json` (permisos, plugins, ícono, splash, nombre) o se arregló algo que solo pasa en el APK (User-Agent, teclado, congelamientos).
- Un cambio solo de `sql/` no necesita APK.

## 1. Cómo se obtiene (no se compila en esta PC)
`android/` no está en el repo: lo genera `expo prebuild` en cada corrida de CI. **No intentes compilar con Gradle local** ni instalar JDK/SDK.

| Vía | Cómo | Cuándo |
|---|---|---|
| **GitHub Actions** (la normal) | push a `main` (o **Actions → APK → Run workflow**) | Siempre. Requiere aprobación explícita del usuario: un push también publica la web |
| EAS (a mano) | `npx eas-cli@latest login` + `npm run build:apk` (perfil `apk` de `eas.json`) | Solo si el usuario lo pide; necesita cuenta de Expo y login interactivo, así que lo corre el usuario |

El workflow: `npm ci` → `tsc --noEmit` → fija `versionCode` = número de corrida → `expo prebuild` → `gradlew assembleRelease` → **verifica la firma** contra `FIRMA_ESPERADA` → publica `facilitadores.apk` en el release `apk-latest`. Con los secretos `UPLOAD_*` también genera `facilitadores.aab` (Google Play, `-PfirmaPlay`).

## 2. Verificar que salió
- `gh run list --workflow=apk.yml --limit 3` y `gh run view <id>` (o `--log-failed` si falló). Informar el resultado real; "listo" solo con el run en verde.
- Descarga fija: `https://github.com/josegalvez1985/facilitador-hub/releases/download/apk-latest/facilitadores.apk` (y `.aab`). El botón **Descargar la app para Android** del login web abre esa URL.
- Si falló: leer el error real del log y reportar la causa; no re-ejecutar el run sin permiso.

## 3. Reglas que no se tocan
- **Nunca** cambiar la clave debug ni `FIRMA_ESPERADA`: los usuarios tendrían que desinstalar.
- `versionCode` lo pone el workflow; no editarlo a mano. La versión visible es `version` de `app.json`.
- El keystore de subida y sus contraseñas solo viven en los secretos de GitHub; nunca en el repo ni en un log.
- La app de Play (firmada por Google) y el APK no se instalan una encima de la otra.
- Immutable releases tiene que seguir apagada en GitHub o no se puede reemplazar `apk-latest`.

## 4. Entregar
- Link de descarga, número de corrida (`versionCode`) y qué cambia para el facilitador.
- Si hubo módulo nativo nuevo: avisar que hay que instalar el APK nuevo encima del anterior (sin desinstalar).
- Cómo instalarlo: abrir el link en el celular, permitir "instalar apps de origen desconocido" y abrirlo.
