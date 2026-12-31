# Facilitadores

## Hecho
- [x] Diseño claro y profesional, navegación móvil y de escritorio.
- [x] Migración a React Native + Expo (APK para Android, PWA para iOS, web con react-native-web).
- [x] Logo del proyecto e íconos de instalación.
- [x] Modo claro/oscuro y 6 temas de color en Perfil.
- [x] Login conectado al backend ORDS (módulo `ethos`), probado con un usuario real.
- [x] ID_FACILITADOR global de la sesión, con aislamiento de datos entre facilitadores.
- [x] Barra inferior del celular: Inicio · Marcar · Menú · Perfil · Salir.
- [x] Evaluaciones (página 11 de APEX): pantalla, menú y endpoints `mi-facilitador` / `mis-evaluaciones`.
- [x] Marcar / Registrar intervención (página 2 de APEX), con GPS y endpoints `mis-intervenciones/*`.
- [x] KPI "Marcaciones del mes" del facilitador logueado.
- [x] Mis horarios (página 3 de APEX) con `mi-agenda`.
- [x] Inicio: los 4 KPIs, Tus clases de hoy y Actividad reciente con datos reales.
- [x] Mi agenda: próximo índice por clase y vista Línea de tiempo.
- [x] Mis materiales: manuales e índices desarrollados y pendientes.
- [x] Intervenciones realizadas (páginas 4, 5 y 6 de APEX) en una sola pantalla, con contadores.
- [x] Historial de intervenciones (páginas 7 y 8 de APEX): búsqueda, facetas Mes/Fecha y edición.
- [x] Mi agenda: se quitó "Añadir clase"; la Línea de tiempo muestra la institución.
- [x] Colores de los manuales iguales a los del sistema APEX.
- [x] Fechas y semana actuales en toda la app.
- [x] Perfil: foto de perfil guardada en el dispositivo (por usuario), visible en Inicio, el menú lateral y el panel Menú.
- [x] Inicio: foto con aureola animada en los colores del tema, junto al saludo.
- [x] Barra superior sin avatar: solo título y campana.
- [x] Manual de uso en Perfil → Ayuda (`docs/manual-usuario.md`, `npm run manual`).
- [x] Campana de notificaciones: próxima clase e institución según la hora actual, con punto de "nueva" que se apaga al verla.
- [x] Formularios 1, 2 y 3 (del sitio editorial-ethos-app) en PDF e imagen, solo con las clases del facilitador, con endpoints `mis-formularios/*`.
- [x] Formularios → Acuerdo de cooperación en PDF (ver y descargar), completo con la institución y su director/a, solo de las instituciones del facilitador.
- [x] Mis facturas: foto de la factura (cámara o galería) a Cloudinary, número, timbrado, fecha (en calendario) y mes, y ver, corregir o borrar las que están por revisar, con endpoints `mis-facturas/*`.

- [x] Mi postulación: formulario por pasos para postularse al año lectivo (`POSTULANTES_FACILITADORES`), con endpoints `mi-postulacion/*`.
- [x] Mi postulación: período de postulación con `FN_POSTULACION_ABIERTA` (`PERIODOS_POSTULACION`, cargada desde el admin, solo lectura); cerrado = solo lectura.
- [x] Mi postulación → Documentos: foto carnet, cédula y títulos o constancias (foto o PDF) a Cloudinary con el preset `fcfacilitadores`, obligatorios.
- [x] Equipo de Claude Code: 13 agentes (`.claude/agents/`), 7 skills (`.claude/skills/`) y `CLAUDE.md` con la coordinación; guía para otros proyectos en `docs/guia-equipo-agentes-claude.md`.
- [x] Mi postulación → Tu contrato: contrato de prestación de servicios en PDF (ver y descargar), sin firmas, solo con la postulación aprobada y el facilitador activo.

## Pendiente
- [ ] Contrato del facilitador: correr de nuevo `sql/postulacion_app_ethos.sql` (8 de 8 handlers) y probar con un facilitador aprobado y activo, uno pendiente y uno inactivo.
- [ ] Web en **facilitadoresfc.online** (workflow `Web`, GitHub Pages): Source = GitHub Actions, registros DNS, Custom domain y Enforce HTTPS (ver README → "iOS y web"). Confirmar que el repo es público (Pages en privado es pago) y que el login funciona desde el dominio (CORS de ORDS).
- [ ] Google Play: crear la clave de subida y cargar los 4 Secrets `UPLOAD_*` (+ variable `FIRMA_PLAY_ESPERADA`), confirmar el paquete `com.facilitadores.app` antes de la primera subida (no se cambia después), subir a mano el primer `facilitadores.aab` a Play Console (prueba interna) y después evaluar la subida automática con una cuenta de servicio.
- [ ] Modo sin conexión en Android: definir qué tiene que funcionar sin señal (ver agenda, marcar y enviar después…). Hoy el token vive solo en memoria y el login necesita el servidor.
- [ ] Mi postulación → Documentos y postulantes que no son facilitadores: correr de nuevo `sql/postulacion_app_ethos.sql` (agrega las 7 columnas `*_URL`, `USUARIO` y el índice `UX_POSTULANTES_FAC_USUARIO_ANIO`; probar también con un usuario que no sea facilitador, como JOSEG; deben quedar 8 de 8 handlers y `[OK] Cloudinary configurado`), cambiar el *Asset folder* del preset `fcfacilitadores` (hoy `samples/ecommerce`), habilitar la entrega de PDF en Cloudinary, generar un **APK nuevo** (`expo-document-picker`) y probar foto, galería y PDF con un facilitador real.
- [ ] Regenerar el API secret de Cloudinary (se pegó en un chat) y actualizarlo en Oracle con `PKG_CLOUDINARY_ETHOS.fijar_credenciales`.
- [ ] Correr en APEX `sql/postulacion_app_ethos.sql` (4 de 4 handlers) y probar alta y corrección con un facilitador real. Confirmar que el año lectivo actual está en `ANIOS_LECTIVOS` y reemplazar el texto de "El proceso" por las etapas y requisitos reales.
- [ ] Correr en APEX `sql/facturas_app_ethos.sql` (después de `cloudinary.sql` y `facturas_facilitadores.sql` del sitio; deben quedar 5 de 5 handlers) y probar alta, corrección y borrado con un facilitador real; confirmar que la factura aparece por revisar en Totales por Facilitador del sitio.
- [ ] Generar un APK nuevo para Mis facturas: se habilitó el permiso de cámara de `expo-image-picker`.
- [ ] Borrar las fotos de Cloudinary al borrar una factura: el `PKG_CLOUDINARY_ETHOS` de Oracle no tiene `BORRAR` (confirmado el 04/11/2026). Correr el `backend/cloudinary.sql` nuevo del sitio, probar con `PKG_CLOUDINARY_ETHOS.probar` y borrar a mano las fotos de prueba que quedaron.
- [ ] Preset `fc` de Cloudinary: cambiar *Asset folder* de `samples/ecommerce` a `facturas-facilitadores` (o dejarlo vacío).
- [ ] Revisar que `historial-intervenciones/:id` tenga GET y PUT en ORDS. Si falta el GET, volver a correr `sql/historial_app_ethos.sql` corregido (3 de 3).

- [ ] Correr en APEX `sql/formularios_app_ethos.sql` (publica `mis-formularios/*`, 4 de 4) y probar los tres formularios con un facilitador real; comparar con el sitio editorial-ethos-app.
- [ ] Generar un APK nuevo para Formularios (`expo-sharing` y `react-native-webview` son módulos nativos) y probar PDF e Imagen de los Form. 1, 2 y 3 en Android: antes la app quedaba "no responde".
- [ ] Correr en APEX: `sql/historial_app_ethos.sql`, `sql/intervenciones_realizadas_app_ethos.sql`, `sql/agenda_app_ethos.sql`, `sql/materiales_app_ethos.sql` y de nuevo `sql/intervenciones_app_ethos.sql` (agrega el resumen ampliado y recientes); probar con TWALDE.
- [ ] Marcar sin instituciones: causa encontrada. `V_INSTITUCIONES` compara el día con `TO_CHAR(..,'FMDAY')`, que en ORDS sale en inglés ("FRIDAY") y nunca coincide. Sin tocar APEX: volver a correr `sql/intervenciones_app_ethos.sql` (crea la copia `V_INSTITUCIONES_APP_ETHOS` y el paquete la usa) y probar con SALVADORAGB.
- [ ] Reemplazar `sql/ords_modulo_ethos_export.sql` por la exportación completa.
- [ ] Gráfico de intervenciones por semana: correr de nuevo `sql/intervenciones_app_ethos.sql` (publica `mis-intervenciones/por-dia`; deben quedar 8 de 8 handlers).
- [ ] Cumpleaños en Inicio: correr de nuevo `sql/facilitador_app_ethos.sql` (publica `cumpleanios-hoy`) y confirmar con su salida los valores de `ACTIVO`.
- [ ] Generar un APK nuevo para que la foto de perfil funcione en Android (`expo-image-picker` y `expo-image-manipulator` son módulos nativos). El workflow `APK` lo hace en el próximo push.
- [ ] Probar la primera corrida del workflow `APK` en GitHub Actions y que el celular instale `facilitadores.apk`.
- [ ] Portar las siguientes páginas de APEX (pasarme la exportación de cada una).
