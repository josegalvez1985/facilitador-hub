// Mi postulación → "Tu contrato": aparece cuando la coordinación aprobó la postulación del año y el
// facilitador está activo (lo decide el servidor: `contrato` en GET mi-postulacion). Arma el PDF en el
// dispositivo (formularios/contrato.ts), para verlo o descargarlo, y firmarlo a mano.

import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Download, Eye, FileSignature } from 'lucide-react-native';

import { documentoContrato, faltantesContrato, type DatosContrato } from './formularios/contrato';
import { Cancelado, cargarImagenesContrato, descargarPdf, sacarPdf } from './formularios/salida';
import { useTheme } from './theme-provider';
import { useToast } from './toast';
import { Button, Card, Text } from './ui';

export function ContratoCard({ contrato }: { contrato: DatosContrato }) {
  const { colors } = useTheme();
  const toast = useToast();
  const [imagenes, setImagenes] = useState<Awaited<ReturnType<typeof cargarImagenesContrato>> | null>(null);
  const [ocupado, setOcupado] = useState<'ver' | 'descargar' | null>(null);

  // Los logos se cargan antes del toque: en la web la pestaña tiene que abrirse sin await previo.
  useEffect(() => {
    let vigente = true;
    cargarImagenesContrato().then((i) => vigente && setImagenes(i));
    return () => {
      vigente = false;
    };
  }, []);

  const sacar = (que: 'ver' | 'descargar') => {
    if (!imagenes || ocupado) return;
    setOcupado(que);
    const doc = documentoContrato(contrato, imagenes);
    (que === 'ver' ? sacarPdf(doc) : descargarPdf(doc))
      .then(() => {
        if (que === 'descargar') toast.success('Contrato descargado', { description: `${doc.archivo}.pdf` });
      })
      .catch((e: unknown) => {
        if (e instanceof Cancelado) return;
        toast.error(que === 'ver' ? 'No se pudo generar el contrato' : 'No se pudo descargar el contrato', { description: e instanceof Error ? e.message : undefined });
      })
      .finally(() => setOcupado(null));
  };

  const faltan = faltantesContrato(contrato);
  return (
    <Card style={{ gap: 12, padding: 20 }}>
      <View style={s.titulo}>
        <FileSignature size={20} color={colors.primaryText} />
        <Text weight="bold" size={16} style={{ flex: 1 }}>
          Tu contrato {contrato.anio}
        </Text>
      </View>
      <Text size={13} color={colors.mutedForeground} style={{ lineHeight: 20 }}>
        Ya podés sacar tu contrato de prestación de servicios, con el Manual de Funciones. Sale con tus datos y sin firmas: imprimilo en dos ejemplares, leelo y firmalo a mano.
      </Text>
      {faltan.length > 0 && (
        <Text size={12} color={colors.destructive} style={{ lineHeight: 18 }}>
          Falta {faltan.join(', ')}: sale en blanco. Pedile a tu coordinador que lo complete, o escribilo a mano.
        </Text>
      )}
      <View style={s.acciones}>
        <Button icon={Download} label={ocupado === 'descargar' ? 'Generando…' : 'Descargar contrato'} onPress={() => sacar('descargar')} disabled={!imagenes || ocupado !== null} />
        <Button variant="outline" icon={Eye} label={ocupado === 'ver' ? 'Generando…' : 'Ver PDF'} onPress={() => sacar('ver')} disabled={!imagenes || ocupado !== null} />
      </View>
      <Text size={11} color={colors.mutedForeground} style={{ lineHeight: 16 }}>
        {Platform.OS === 'web' ? 'Descargar lo guarda en tu equipo; Ver PDF lo abre en una pestaña nueva.' : 'Descargar te deja elegir la carpeta donde guardarlo; Ver PDF abre el menú para elegir un visor.'}
      </Text>
    </Card>
  );
}

const s = StyleSheet.create({
  titulo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  acciones: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
