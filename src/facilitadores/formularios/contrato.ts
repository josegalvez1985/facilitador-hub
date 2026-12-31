// El "Contrato de prestación de servicios" entre la Editorial Ethos y el facilitador, a partir del
// modelo "JV26 - CONTRATO FACILITADORES" (31/12/2026): A4 vertical, el contrato en Times y, en hoja
// aparte, el "Manual de Funciones" que forma parte de él, en Helvetica. Solo en PDF.
//
// Los datos salen de `contrato` en GET mi-postulacion (sql/postulacion_app_ethos.sql): el servidor
// lo manda solo si la postulación del año está APROBADA y el facilitador del token está activo, con
// lo que hay en FACILITADORES (no lo que se corrija después en la postulación). Lo que falta sale
// como línea en blanco, para completarlo a mano.
//
// SIN FIRMAS (Jose, 31/12/2026): las dos partes firman a mano sobre la línea de puntos. El modelo
// traía la firma de la Editorial y no se incluye a propósito.
//
// El texto es el del modelo, con las erratas de tipeo corregidas (Jose, 31/12/2026); la redacción de
// las cláusulas no se toca. El año es el lectivo de la postulación y la fecha es siempre la del
// modelo: 01 de marzo de ese año (Jose, 31/12/2026).

import { dato, HOJA, letra, lineas, palabras, type Palabra } from './acuerdo';
import { NEGRO, PintorPdf, type Letra, type Logo, type Pintor } from './pintor';
import type { Documento } from './planilla';

const MARGEN = { izq: 36.5, der: 36.5, arriba: 74, abajo: 50 };
const ANCHO_TEXTO = HOJA.ancho - MARGEN.izq - MARGEN.der;
const TAM = 11;
const INTERLINEA = 13;

/** Lo que manda el servidor cuando ya se puede sacar el contrato. */
export type DatosContrato = { anio: string; nombre: string; cedula: string; direccion: string; ciudad: string };

const BLANCO = '____________________';

/* ---- El texto del modelo ----------------------------------------------------------------------- */

/** `relleno`: la última línea se completa con guiones, para que no se pueda agregar nada. */
type Parrafo = { texto: string; titulo?: boolean; relleno?: boolean };

const CONTRATO: Parrafo[] = [
  { texto: '**LAS PARTES**', titulo: true },
  {
    texto:
      'LA EDITORIAL ETHOS E.A.S con RUC 80168709-8, representada por el Sr. Santiago Monti, en su carácter de Presidente y el Lic. Samuel Zaracho, en su carácter de representante suplente, con domicilio en Tte. 2° Ezequiel Solis c/ Pasaje Tembetary N°4798, de la ciudad de Asunción, denominada en adelante “LA EDITORIAL”, por una parte; y el señor/a **{nombre}** con C.I. N° **{cedula},** con domicilio en calle **{direccion}** de la Ciudad de **{ciudad}** en adelante “EL FACILITADOR”, por la otra.',
    relleno: true,
  },
  { texto: '**EXPONEN**', titulo: true },
  {
    texto:
      'Que LA EDITORIAL es una Organización sin Fines de Lucro que desarrolla programas de impacto positivo en la República del Paraguay. Que, EL FACILITADOR realizará servicios, según descripción de tareas sin relación de dependencia, declarando conocer la estructura y fines sociales de LA EDITORIAL.',
    relleno: true,
  },
  { texto: 'Reconociéndose ambas partes con plena capacidad legal para celebrar este contrato, lo hacen conforme a las siguientes cláusulas:', relleno: true },
  { texto: '**DEL OBJETO DE LA PRESTACIÓN**', titulo: true },
  {
    texto:
      '1ª.- LA EDITORIAL contrata a “EL FACILITADOR” para realizar servicios según la descripción de tareas que constan en el “Manual de Funciones del Facilitador” que se adjunta y forma parte de este contrato.',
    relleno: true,
  },
  {
    texto:
      '2ª.- EL FACILITADOR acepta prestar el servicio de forma independiente, por su cuenta y riesgo, poniendo de su parte todos sus conocimientos y realizando las tareas detalladas en el Anexo de la manera más responsable y eficaz, para alcanzar los resultados esperados y el mejor cumplimiento de este contrato.',
    relleno: true,
  },
  {
    texto:
      '3ª.- LA EDITORIAL no se hace responsable por daños ocasionados a terceros en accidentes protagonizados por EL FACILITADOR, como tampoco es responsable por los daños propios sufridos por éste.',
    relleno: true,
  },
  {
    texto:
      '4ª.- EL FACILITADOR se compromete a no utilizar la información relativa a la EDITORIAL o sus colaboradores, en ningún caso, salvo autorización expresa por escrito de LA EDITORIAL, aun después de terminada su relación con la EDITORIAL.',
    relleno: true,
  },
  {
    texto:
      '5ª.- EL FACILITADOR, se compromete a no divulgar por cualquier medio de comunicación y/o redes sociales las actividades que se desarrollan dentro de los proyectos y programas de la EDITORIAL, quien se reserva todos los derechos inherentes a sus proyectos, programas y/o actividades que surgen dentro del marco de estos.',
  },
  {
    texto:
      'Asimismo, queda convenida la expresa habilitación de cesión del presente contrato de prestación de servicios, en carácter de coadyuvantes, colaborador/es y/o cualquiera otra condición que hagan a sus servicios, mediando acuerdo fehaciente previo de los responsables legales de LA EDITORIAL.',
    relleno: true,
  },
  {
    texto:
      '6ª.- Las responsabilidades y funciones antes descritas son meramente enunciativas y no limitan a EL FACILITADOR a desarrollar sus servicios con los métodos que, a idoneidad, conciencia de este sean menester para ejecutarlos a cabalidad, debiendo actuar dentro de las prescripciones éticas y legales establecidas para el efecto, pero siempre teniendo en mira y finalidad el objeto del presente contrato.',
    relleno: true,
  },
  {
    texto:
      '7ª.- EL FACILITADOR se compromete a instalar en su dispositivo móvil personal la aplicación proporcionada por LA EDITORIAL, con el objetivo de reportar en tiempo real las intervenciones realizadas desde las Instituciones Educativas asignadas. Asimismo, autoriza el acceso a información relacionada con la hora y la geolocalización de dichos reportes, con el único propósito de garantizar el cumplimiento de las tareas asignadas.',
    relleno: true,
  },
  { texto: '**HONORARIOS:**', titulo: true },
  { texto: '8ª.- Por el pago de sus servicios prestados, EL FACILITADOR percibirá honorarios fijados por las partes según presupuesto contemplado en la siguiente cláusula de este contrato.', relleno: true },
  {
    texto:
      '9ª.- EL FACILITADOR, en el transcurso de la 2da semana de cada mes, deberá presentar su Reporte debidamente completado, firmado y sellado. Si lo hace en tiempo y forma, en el transcurso de la 3ra semana de cada mes, LA EDITORIAL realizará las verificaciones pertinentes y autorizará la emisión de la factura legal, conforme a la legislación tributaria vigente, correspondiente a las intervenciones realizadas y debidamente reportadas. EL FACILITADOR se compromete a presentar todos los Reportes y Facturas originales, cuando sea requerido por LA EDITORIAL. EL FACILITADOR percibirá la suma de 30.000 Gs IVA INCLUIDO (guaraníes treinta mil), por cada intervención/clase de 1 (una) hora cátedra de duración realizada en la/s Institución/es Educativa/s asignada/s; y los honorarios serán pagados entre los días 1 y 5 del mes siguiente al de los servicios prestados.',
  },
  {
    texto:
      '10ª.- EL FACILITADOR no podrá dejar los servicios sin causa justificada, ni ausentarse en forma intempestiva. En casos de ausencias o imposibilidad de cumplimiento de los servicios pactados, deberá comunicar a LA EDITORIAL, en un plazo no mayor a 24hs, al siguiente correo: crafael@juventudconvalores.org. El abandono de sus actividades sin comunicación fehaciente es causa de rescisión de contrato.',
    relleno: true,
  },
  {
    texto:
      '11ª.- Las partes acuerdan que LA EDITORIAL establecerá los criterios requeridos para sus programas dependiendo de la actividad de estos, y EL FACILITADOR atendiendo la correcta prestación de sus servicios y dedicando el tiempo y su capacidad en busca del mayor logro de los objetivos del presente contrato, aclarando que las responsabilidades en caso de la mala o negligente realización de los servicios serán exclusivamente a cargo de EL FACILITADOR. Forma parte del presente contrato la obligación de informar y poner en consideración de LA EDITORIAL, en forma detallada y puntual, todas las cuestiones relativas a sus actividades, dentro de los plazos señalados.',
    relleno: true,
  },
  { texto: '**PLAZO:**', titulo: true },
  {
    texto:
      '12ª.- El presente Contrato tendrá vigencia desde la fecha de suscripción hasta el 31 de octubre del presente año. Cualquier modificación deberá ser acordada por escrito. Ambas partes podrán rescindir este contrato, sin causa, con un preaviso de 30 días de anticipación. Si el motivo de la rescisión fuere por incumplimiento de cualquiera de las cláusulas del presente contrato, la parte afectada podrá rescindir automáticamente el contrato sin responsabilidad pecuniaria comunicando a la otra por medio de telegrama colacionado, correo electrónico o cualquier otro medio de comunicación escrita, con 48 (cuarenta y ocho horas) de anticipación. Si EL FACILITADOR omitiere la comunicación en la forma o por el plazo establecido en la cláusula 10ª, perderá el derecho a percibir el monto de sus honorarios mensuales devengados, sin perjuicio de indemnizar a LA EDITORIAL por los daños y perjuicios que resulten a la misma por su incumplimiento, la cual será equivalente a los últimos 30 días de facturación de EL FACILITADOR. Son motivos justificados de terminación del presente contrato sin responsabilidad para las partes, a más de los mencionados en el presente contrato, los establecidos en el art. 851 del Código Civil.',
    relleno: true,
  },
  {
    texto:
      '13ª.- Este contrato se rige por las normas establecidas en los artículos 715, 845 al 851 del Código Civil y demás concordantes. Las partes acuerdan someter cualquier controversia que surja de la ejecución de este contrato o tenga relación con el mismo, con su interpretación, validez o invalidez, a un proceso de arbitraje ante el Centro de Arbitraje y Mediación - Paraguay de la Cámara Nacional de Comercio y Servicios de Paraguay. El mismo se desarrollará en la sede del Centro, de acuerdo con las normas de procedimiento para arbitraje que posee dicha institución, ante un tribunal arbitral conformado por tres árbitros designados de la lista del Cuerpo Arbitral del Centro de Arbitraje y Mediación - Paraguay, que decidirá conforme a derecho, siendo el laudo definitivo y vinculante para las partes. Se aplicará el reglamento respectivo y demás disposiciones que regule dicho procedimiento al momento de ser requerido, declarando las partes conocer y aceptar las vigentes, incluso en orden a su régimen de gastos y costas, considerándolos parte integrante del presente contrato.',
    relleno: true,
  },
  {
    texto:
      '14ª.- Para todos los efectos legales, las partes constituyen domicilio especial en los lugares especificados en el acápite de este instrumento, donde serán válidas todas las notificaciones sean judiciales o extrajudiciales, permaneciendo estos domicilios plenamente vigentes a todos los efectos, en tanto no medie telegrama colacionado, o comunicación escrita fehaciente comunicando el cambio de dirección.',
    relleno: true,
  },
  {
    texto:
      '15ª.- En caso de eventual nulidad de alguna de las cláusulas del presente contrato, la misma afectará solamente a esa Cláusula y no invalidará el contrato. En Asunción del Paraguay, a los 01 día de marzo del año {anio}, previa lectura y ratificación de su contenido, firman las partes en dos ejemplares de un mismo tenor y a un solo efecto.',
  },
];

/** El Manual de Funciones: [tarea general, resultados esperados]. Cada elemento es un párrafo. */
const MANUAL: [string, string[]][] = [
  [
    '1. En cada Edición, debe participar de todo el PROCESO DE POSTULACIÓN que incluye: a) Facilitadores (ya estuvieron en años anteriores): presentación de Formulario de Postulación y documentos, participación de Pre-Casting, Casting y Entrenamiento; y b) Postulantes a Facilitadores (nuevos): participar de todo lo citado anteriormente y también de la reunión de presentación y la entrevista personal.',
    ['Que los Facilitadores Bi-Vocacionales demuestren verdadero interés y compromiso en capacitarse y entrenarse. A través del proceso se pueda evaluar si tienen efectivamente el perfil (“Factor JV”) para Facilitador/a del Proyecto.'],
  ],
  [
    '2. Durante cada período académico, desde marzo hasta el 31 de OCTUBRE, debe cumplir responsablemente en tiempo y forma con su AGENDA DEL FACILITADOR, y realizar todas las intervenciones programadas en las IEs, en los grados/cursos, días y horarios que le fueron asignados, salvo por: a) motivos ajenos a su voluntad, como por ejemplo tormenta o lluvia intensa, jornada sindical, feriados, asuetos, vacaciones de invierno, exámenes y actividades institucionales (día del maestro/san juan/folklore/niño/juventud/primavera/safari/olimpiadas), y b) motivos personales de fuerza mayor, como por ejemplo enfermedad (avisar al menos 12 horas antes) o duelo. En ambos casos, debe informar con anticipación y justificar por WhatsApp (en grupo de zona y grupo de la IE) y por último registrar en el Formulario de Reporte del Facilitador.',
    ['Desarrollar toda y completamente la Planificación Anual a fin de que los niños y jóvenes beneficiarios del Proyecto conozcan, interioricen y apliquen en sus vidas los Principios y Valores que están en los Programas.'],
  ],
  [
    '3. Durante todo el período académico, deben seguir de forma secuencial la PLANIFICACIÓN ANUAL de cada principio/manual y prepararse anticipadamente para que cada INTERVENCIÓN de 40 minutos que realizan en las IEs, sea muy efectiva y transformadora. La preparación incluye la lectura completa del Principio a desarrollar y la práctica de las metodologías (AEX, SEN, ICO, HIS, CDE, y MR). Debe también llevar consigo los materiales y equipamiento que la Fundación le provee, según lo requerido para cada intervención.',
    ['Excelente preparación de parte de los Facilitadores Bi-Vocacionales siguiendo fielmente las Planificaciones Anuales, a fin de que los beneficiarios del Proyecto conozcan, interioricen y apliquen en sus vidas los Principios y Valores que están en los Programas.'],
  ],
  [
    '4. Deben presentarse en las Instituciones Educativas siempre pulcros, vestidos sobriamente, usando el uniforme y la credencial. Asimismo, deben llevar siempre la Planificación Anual y el/los Manual/es que corresponde desarrollar, así como también el Kit Digital y los materiales que eventualmente requiera cada intervención. Todo esto les es proveído por la Fundación.',
    ['Identificación clara de los Facilitadores del Proyecto en las IEs, y que estos cuenten con todo lo necesario para realizar intervenciones de calidad/potentes.'],
  ],
  [
    '5. Tienen el deber de cuidar, mantener limpio y en buen estado de conservación todos los MATERIALES y EQUIPAMIENTO proveído por la Fundación y citado anteriormente en el punto 4. Al final de cada edición, deben devolver todo tal cual como se les entregó.',
    ['Utilizar los materiales y equipamiento sin inconvenientes durante toda la edición, y volver a reutilizar para los siguientes años.'],
  ],
  [
    '6. Como parte de sus responsabilidades, el Facilitador deberá instalar en su dispositivo móvil personal la aplicación proporcionada por la Fundación. Esta herramienta permitirá reportar en tiempo real las intervenciones realizadas en las Instituciones Educativas asignadas. Además, el Facilitador autoriza el acceso a información sobre la hora y la geolocalización de cada reporte.',
    ['Verificar el cumplimiento de las tareas asignadas y optimizar el seguimiento del programa.', 'Garantizar la transparencia y efectividad del proyecto.'],
  ],
  [
    '7. En cuanto a las tareas ADMINISTRATIVAS, compartimos una carpeta online con cada Facilitador Bi-Vocacional, y estos deben mantener actualizados los Formularios N°1 (Postulación de cada IE), N°2 (Agenda del Facilitador), N°3 (Reporte del Facilitador de cada IE). Trabajamos por Etapas Administrativas, y al inicio de cada etapa, deben imprimir el correspondiente reporte ORIGINAL y llevar consigo DIARIAMENTE a las IEs a fin de completar manualmente las intervenciones realizadas/no realizadas y hacer firmar a los docentes responsables de la hora cátedra. Al término de cada período administrativo, deben firmar ellos, hacer firmar y sellar a las autoridades de la IE, escanear y subirlo a sus respectivas carpetas online, y aguardar que la Coordinación apruebe dichas intervenciones y autorice el pago mediante presentación de factura física o digital, en concepto de servicios prestados. Asimismo, al final de cada semestre académico, deben entregar/enviar a la Fundación todos los reportes y facturas ORIGINALES. También deben completar estos reportes de forma DIGITAL, con una frecuencia semanal.',
    ['Orden y transparencia en la gestión de información y resultados cuantificables del proyecto.'],
  ],
  [
    '8. En cada Edición, deben repartir los MANUALES de los Programas, a los niños y jóvenes beneficiarios del Proyecto.',
    ['Que los beneficiarios del Proyecto cuenten con su propio material didáctico. El objetivo final es que conozcan, interioricen y apliquen los Principios y Valores que están en los Programas.'],
  ],
  [
    '9. Colaboran con todo lo referente al Concurso Nacional “MI EXPERIENCIA JV”: promoción, recolección, selección y premiación de historias de transformación personal.',
    ['Lograr que la mayor cantidad posible de Beneficiarios comparta su historia personal de transformación con relación a los Principios desarrollados, y así podamos leerlas y conocer el IMPACTO del Proyecto JV en ellos.'],
  ],
  [
    '10. Colaboran con la difusión del código QR de la ENCUESTA Anual realizada a los niños y jóvenes beneficiarios.',
    ['Medir el IMPACTO del proyecto a través de una muestra representativa.'],
  ],
  [
    '11. El Facilitador compartirá en los grupos de WhatsApp de la Fundación las experiencias más significativas de las intervenciones, para su inclusión en la revista anual “Hechos de los Facilitadores”.',
    ['Documentar y difundir vivencias clave del proyecto.'],
  ],
  [
    '12. Semanalmente, y siempre que sea convocado/a, deberá participar en la Reunión General de Facilitadores, que se realiza de forma virtual los viernes, de 16:30 a 17:30.',
    ['Garantizar capacitación continua y alineación con los objetivos del programa.'],
  ],
];

/* ---- El dibujo ---------------------------------------------------------------------------------- */

/**
 * Mide letra por letra: jsPDF mide las palabras con kerning pero las dibuja sin él, y con palabras
 * como FACILITADOR se comía el espacio siguiente ("FACILITADORacepta").
 */
class PintorContrato extends PintorPdf {
  private anchos = new Map<string, number>();
  ancho(s: string, l: Letra) {
    let total = 0;
    for (const c of s) {
      const clave = `${c}${l.tam}${l.negrita ? 'n' : ''}${l.serif ? 's' : ''}`;
      const w = this.anchos.get(clave) ?? super.ancho(c, l);
      this.anchos.set(clave, w);
      total += w;
    }
    return total;
  }
}

type Imagenes = { logoEthos: Logo | null; logoJv: Logo | null };

/** La tabla del Manual de Funciones: bordes, relleno de las celdas y colores del modelo. */
const TABLA = { izq: 46, der: 549.5, medio: 301.5, pad: 5.5, tam: 10, interlinea: 11.5, gris: '#bfbfbf', durazno: '#f7caac', rojo: '#c00000' };

function dibujar(p: Pintor, d: DatosContrato, img: Imagenes) {
  let y = MARGEN.arriba;
  const limite = HOJA.alto - MARGEN.abajo;

  /** Los dos logos van arriba en todas las hojas. */
  const encabezado = () => {
    if (img.logoEthos) p.imagen(img.logoEthos, 38, 16, 56, 56);
    if (img.logoJv) p.imagen(img.logoJv, 504, 16, 56, 56);
    y = MARGEN.arriba;
  };
  const nuevaHoja = () => {
    p.nuevaPagina?.();
    encabezado();
  };
  const lugar = (alto: number) => {
    if (y + alto > limite) nuevaHoja();
  };

  /** Una línea en `x`, justificada a `ancho` si no es la última. Devuelve dónde terminó. */
  const escribir = (linea: Palabra[], x: number, ancho: number, justificar: boolean, base: Letra, inter: number) => {
    const espacio = p.ancho(' ', { ...base, negrita: false });
    const usado = linea.reduce((a, w) => a + w.ancho, 0) + espacio * (linea.length - 1);
    const extra = justificar && linea.length > 1 ? (ancho - usado) / (linea.length - 1) : 0;
    let cx = x;
    linea.forEach((w, i) => {
      if (i) cx += espacio + extra;
      for (const pz of w.piezas) {
        p.texto(pz.s, cx, y + inter / 2, { ...base, negrita: pz.negrita });
        cx += pz.ancho;
      }
    });
    return cx;
  };

  const centrar = (s: string, cx: number, l: Letra, alto: number) => p.texto(s, cx - p.ancho(s, l) / 2, y + alto / 2, l);

  /* ---- El contrato ---- */

  const serif = letra({}, TAM);
  const espacio = p.ancho(' ', serif);

  encabezado();
  centrar('CONTRATO DE PRESTACIÓN DE SERVICIOS', HOJA.ancho / 2, letra({ negrita: true }, 14), 16);
  y += 16;

  for (const par of CONTRATO) {
    const texto = par.texto.replace(/\{(\w+)\}/g, (_, k: keyof DatosContrato) => d[k] || BLANCO);
    if (par.titulo) {
      // Un título no queda solo al pie: con él tienen que entrar dos líneas del párrafo siguiente.
      y += 10;
      lugar(INTERLINEA * 3);
      centrar(texto.replace(/\*/g, ''), HOJA.ancho / 2, letra({ negrita: true }, TAM), INTERLINEA);
      y += INTERLINEA;
      continue;
    }
    const ls = lineas(palabras(p, texto, TAM), espacio, ANCHO_TEXTO);
    ls.forEach((linea, i) => {
      lugar(INTERLINEA);
      const ultima = i === ls.length - 1;
      const fin = escribir(linea, MARGEN.izq, ANCHO_TEXTO, !ultima, serif, INTERLINEA);
      if (ultima && par.relleno) {
        const guiones = Math.floor((MARGEN.izq + ANCHO_TEXTO - fin - espacio) / p.ancho('-', serif));
        if (guiones > 0) p.texto('-'.repeat(guiones), fin + espacio, y + INTERLINEA / 2, serif);
      }
      y += INTERLINEA;
    });
  }

  // Las firmas: en blanco, para firmar a mano. Van juntas, en la misma hoja.
  lugar(130);
  y += 95;
  for (const [quien, cx] of [
    ['EL FACILITADOR', 125],
    ['LA EDITORIAL', HOJA.ancho - 150],
  ] as const) {
    centrar('.'.repeat(38), cx, serif, INTERLINEA);
    y += INTERLINEA;
    centrar(quien, cx, serif, INTERLINEA);
    y -= INTERLINEA;
  }

  /* ---- El Manual de Funciones ---- */

  const T = TABLA;
  const arial: Letra = { tam: T.tam, color: NEGRO };
  const espacioT = p.ancho(' ', arial);
  const cortar = (s: string, ancho: number) => lineas(palabras(p, s, T.tam, false), espacioT, ancho);
  /** Los párrafos de una celda, ya cortados, desde el `y` actual. */
  const celda = (parrafos: Palabra[][][], x: number, ancho: number) => {
    const y0 = y;
    for (const ls of parrafos)
      ls.forEach((linea, i) => {
        escribir(linea, x + T.pad, ancho - 2 * T.pad, i < ls.length - 1, arial, T.interlinea);
        y += T.interlinea;
      });
    y = y0;
  };

  nuevaHoja();
  y += 6;

  // Título, sobre gris
  p.rect(T.izq, y, T.der - T.izq, 2 * T.interlinea + 2, T.gris, NEGRO);
  y += 1;
  for (const s of ['PROYECTO ESTUDIANTIL JUVENTUD CON VALORES', 'MANUAL DE FUNCIONES FACILITADOR BI - VOCACIONAL']) {
    centrar(s, (T.izq + T.der) / 2, { ...arial, negrita: true, color: T.rojo }, T.interlinea);
    y += T.interlinea;
  }
  y += 1;

  // La ficha del cargo, a todo el ancho
  for (const parrafos of [
    ['**Nombre: Facilitador Bi-Vocacional**'],
    ['**Objetivo General Del Ocupante Del Cargo:** Realizar intervenciones/clases de Principios y valores en IEs (Instituciones Educativas)'],
    ['**Condición Del Cargo:** Tiempo Parcial', '**Reporta a:** Coordinación del Proyecto y Equipo de líderes'],
  ]) {
    const ls = parrafos.map((s) => cortar(s, T.der - T.izq - 2 * T.pad));
    const alto = ls.flat().length * T.interlinea + 3;
    p.rect(T.izq, y, T.der - T.izq, alto, null, NEGRO);
    y += 1.5;
    celda(ls, T.izq, T.der - T.izq);
    y += alto - 1.5;
  }

  // Los encabezados de las dos columnas
  const altoCab = T.interlinea + 3;
  for (const [s, x1, x2] of [
    ['TAREAS GENERALES', T.izq, T.medio],
    ['RESULTADOS ESPERADOS', T.medio, T.der],
  ] as const) {
    p.rect(x1, y, x2 - x1, altoCab, T.durazno, NEGRO);
    centrar(s, (x1 + x2) / 2, { ...arial, negrita: true }, altoCab);
  }
  y += altoCab;

  // Una fila por tarea: no se parte entre dos hojas.
  for (const [tarea, resultados] of MANUAL) {
    const izq = [cortar(tarea, T.medio - T.izq - 2 * T.pad)];
    const der = resultados.map((s) => cortar(s, T.der - T.medio - 2 * T.pad));
    const alto = Math.max(izq.flat().length, der.flat().length) * T.interlinea + 10;
    if (y + alto > limite) {
      nuevaHoja();
      y += 6;
    }
    p.rect(T.izq, y, T.medio - T.izq, alto, null, NEGRO);
    p.rect(T.medio, y, T.der - T.medio, alto, null, NEGRO);
    y += 5;
    celda(izq, T.izq, T.medio - T.izq);
    celda(der, T.medio, T.der - T.medio);
    y += alto - 5;
  }
}

/* ---- El documento ------------------------------------------------------------------------------- */

/** Lo que falta para completar el contrato, para avisarlo en la pantalla. */
export function faltantesContrato(d: DatosContrato): string[] {
  return [!d.nombre && 'tu nombre', !d.cedula && 'tu cédula', !d.direccion && 'tu dirección', !d.ciudad && 'tu ciudad'].filter((x): x is string => !!x);
}

/** El contrato en A4 vertical. Requiere `cargarJsPdf()` antes de `pdf`, como los demás. */
export function documentoContrato(x: DatosContrato, img: Imagenes): Pick<Documento, 'archivo' | 'pdf'> {
  const d: DatosContrato = {
    anio: dato(x.anio),
    nombre: dato(x.nombre),
    cedula: dato(x.cedula),
    // El modelo ya dice "en calle": sin repetirlo si la dirección empieza igual.
    direccion: dato(x.direccion).replace(/^calle\s+/i, ''),
    ciudad: dato(x.ciudad),
  };
  // Sin los caracteres que no van en el nombre de un archivo.
  const archivo = ['Contrato de prestación de servicios', d.nombre.replace(/[\\/:"<>|?]/g, ''), d.anio].filter(Boolean).join(' - ');
  return {
    archivo,
    pdf: ({ jsPDF }) => {
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      doc.setProperties({ title: archivo });
      doc.viewerPreferences({ DisplayDocTitle: true });
      dibujar(new PintorContrato(doc, 25.4 / 72, 0, 0), d, img);
      return doc;
    },
  };
}
