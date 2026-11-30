---
name: seguridad-app
description: 'Checklist de seguridad defensiva de facilitadores: token ORDS y sesión (APK en memoria, PWA en localStorage, biometría), aislamiento entre facilitadores, exposición de datos en endpoints, PL/SQL dinámico, firma de Cloudinary, datos bancarios, WebView, secretos de firma y dependencias. Usar al revisar cambios sensibles o pedir una auditoría. Complementa a /security-review.'
---

# Seguridad de la app

Solo análisis defensivo sobre el repo. Nada de pruebas activas contra ORDS, oracleapex.com ni Cloudinary. Nunca copiar un secreto a un informe.

## Sesión y autenticación (`src/facilitadores/auth/`, `PKG_AUTH_ETHOS`)
- [ ] Toda llamada protegida pasa por `authFetch`; ningún `fetch` con `Authorization` directo.
- [ ] Token inválido (401, o 200 con `success:false` y "token inválido/expirado") detectado antes de `res.ok`.
- [ ] APK: token solo en memoria. PWA: solo en `facilitadores.sesion` (`CLAVE_SESION_WEB`), borrado en logout/expiración/401; un token vencido guardado nunca se usa. En ningún otro lugar.
- [ ] Credenciales recordadas solo tras un login correcto (SecureStore / localStorage). Biometría: nunca guarda el token; hace un login nuevo con las claves `facilitadores-bio-*`; solo APK; se desactiva si el servidor rechaza la contraseña.
- [ ] Nunca apuntar al módulo `facilitadores` ni a `auth_facilitadores.sql`.

## Aislamiento y exposición
- [ ] El id del facilitador sale del token en el servidor; el cliente no lo manda (o, en endpoints viejos, manda el de sesión y filtra con `soloDelFacilitador()`).
- [ ] Sin id (`null` o sin resolver) no se piden datos; nunca "todos".
- [ ] Excepciones con sus límites: `cumpleanios-hoy` solo `nombre` y `soy_yo`; `mi-postulacion` cualquier usuario, solo la suya.
- [ ] ¿Un usuario puede pedir el `:id` de un registro ajeno (factura, intervención, postulación)? El paquete tiene que filtrar por el usuario del token.
- [ ] Respuestas mínimas: facturas nunca devuelven cantidad, sueldo ni monto; nada de fechas de nacimiento ni columnas de más.
- [ ] Datos bancarios de la postulación: nunca en el dispositivo (ni AsyncStorage ni localStorage); ediciones sin guardar solo en memoria.
- [ ] Foto de perfil: solo en el dispositivo, nunca subida al backend.

## PL/SQL (`sql/`)
- [ ] Cada handler valida el token y declara el parámetro de cabecera `Authorization`.
- [ ] `EXECUTE IMMEDIATE` / `OPEN … FOR` con texto: solo binds; nombres de objeto validados.
- [ ] Escrituras con columnas nombradas (nunca `VALUES r` / `SET ROW`) y solo mientras la regla lo permite (postulación: `FN_POSTULACION_ABIERTA`, 409 si está cerrada; facturas: solo `CANTIDAD = 0`).
- [ ] Mensajes de error que no filtran SQL ni estructura interna. Sin `GRANT`s amplios.

## Archivos (Cloudinary)
- [ ] La firma la genera Oracle (`CLOUDINARY_CONFIG`); el secreto nunca viaja al cliente.
- [ ] La subida pasa por `pedirExterno` / `subirACloudinary`; tipos y tamaños acotados; el enlace guardado es del cloud propio.

## Cliente
- [ ] WebView (`formularios/hoja-nativa.tsx`) y `innerHTML` (`formularios/salida.ts`, web): ningún dato del usuario interpolado sin escapar.
- [ ] Sin datos sensibles en logs, URLs ni mensajes de error.
- [ ] User-Agent nativo sin "okhttp".

## Secretos e infraestructura
- [ ] `.env`, `*.jks`, keystores y `UPLOAD_*` fuera del repo (`git ls-files`); `EXPO_PUBLIC_*` es público a propósito: nada secreto ahí.
- [ ] `apk.yml`: `FIRMA_ESPERADA` sin cambios; sin `${{ }}` con datos controlables dentro de `run`.
- [ ] `.claude/settings*.json`: reglas `allow` que permitan comandos destructivos o directorios de otros proyectos.
- [ ] `npm audit --omit=dev` (solo lectura); reportar, no actualizar sin aprobación.

## Pendientes conocidos (no reportarlos como nuevos)
Un token activo por usuario compartido con el sistema anterior; token de 6 h sin renovación; CORS de ORDS abierto (lo maneja ORDS); sesión de la PWA en localStorage por decisión del usuario (24/11/2026). Sí señalar si un cambio los **empeora**.

## Formato del hallazgo
Severidad · archivo:línea · entrada que controla el atacante · qué obtiene · mitigación · ¿nuevo o preexistente?
