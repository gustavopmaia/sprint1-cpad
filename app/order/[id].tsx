import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/src/theme/colors';
import { useOrders } from '@/src/context/OrdersContext';
import StatusBadge from '@/src/components/StatusBadge';
import PrimaryButton from '@/src/components/PrimaryButton';

function formatDate(iso?: string) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function DetalheOrdemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getOrder, startOrder, attachPhoto, completeOrder } = useOrders();
  const order = getOrder(id);

  const [erroFoto, setErroFoto] = useState('');
  const [erroMaps, setErroMaps] = useState('');

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Ordem não encontrada.</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backLink}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const isPendente = order.status === 'PENDENTE';
  const isEmAndamento = order.status === 'EM_ANDAMENTO';
  const isFeito = order.status === 'FEITO';
  const kmLabel = `km ${order.kmInicial} - ${order.kmFinal}`;

  const iniciarAtendimento = () => {
    Alert.alert(
      'Iniciar atendimento',
      'Confirma o início do atendimento desta ordem?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Confirmar', onPress: () => startOrder(order.id) },
      ]
    );
  };

  const anexarFoto = () => {
    setErroFoto('');
    attachPhoto(order.id);
  };

  const concluirAtendimento = () => {
    if (!order.fotoAnexada) {
      setErroFoto('Faça o upload da foto antes de concluir.');
      return;
    }
    Alert.alert(
      'Concluir atendimento',
      'Confirma a conclusão desta ordem de serviço?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Concluir',
          onPress: () => {
            completeOrder(order.id);
            router.replace('/(tabs)');
          },
        },
      ]
    );
  };

  const abrirMaps = async () => {
    setErroMaps('');
    const { latitude, longitude } = order.coordenadas;
    const url = `https://maps.google.com/?q=${latitude},${longitude}`;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      setErroMaps('Não foi possível abrir o Maps neste dispositivo.');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhe da ordem</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Text style={styles.kmLabel}>{kmLabel}</Text>
          <StatusBadge value={isFeito ? order.status : order.prioridade} />
        </View>

        <View style={styles.block}>
          <Text style={styles.blockLabel}>TIPO DE ROÇADA</Text>
          <Text style={styles.blockValue}>{order.tipoRocada}</Text>
        </View>

        <View style={styles.rowBlocks}>
          <View style={[styles.block, styles.blockHalf]}>
            <Text style={styles.blockLabel}>EXTENSÃO</Text>
            <Text style={styles.blockValue}>{order.extensaoMetros}m</Text>
          </View>
          <View style={[styles.block, styles.blockHalf]}>
            <Text style={styles.blockLabel}>LADO</Text>
            <Text style={styles.blockValue}>{order.lado}</Text>
          </View>
        </View>

        {order.observacao ? (
          <View style={styles.block}>
            <Text style={styles.blockLabel}>OBSERVAÇÃO</Text>
            <Text style={styles.obsText}>{order.observacao}</Text>
          </View>
        ) : null}

        {isFeito && (
          <View style={[styles.block, styles.doneBlock]}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.done} style={styles.doneIcon} />
            <View>
              <Text style={styles.blockLabel}>CONCLUÍDO EM</Text>
              <Text style={styles.doneDate}>{formatDate(order.concluidoEm)}</Text>
            </View>
          </View>
        )}

        {isEmAndamento && (
          <TouchableOpacity
            style={[styles.uploadArea, order.fotoAnexada && styles.uploadDone]}
            onPress={order.fotoAnexada ? undefined : anexarFoto}
            activeOpacity={order.fotoAnexada ? 1 : 0.7}
          >
            {order.fotoAnexada ? (
              <>
                <Ionicons name="checkmark-circle" size={32} color={Colors.done} />
                <Text style={styles.uploadDoneText}>Foto anexada</Text>
              </>
            ) : (
              <>
                <Ionicons name="camera-outline" size={32} color={Colors.label} />
                <Text style={styles.uploadText}>FAZER UPLOAD</Text>
              </>
            )}
          </TouchableOpacity>
        )}

        {isFeito && order.fotoAnexada && (
          <View style={[styles.uploadArea, styles.uploadDone]}>
            <Ionicons name="image-outline" size={28} color={Colors.done} />
            <Text style={styles.uploadDoneText}>Foto registrada</Text>
          </View>
        )}

        <View style={styles.actions}>
          {!isFeito && (
            <>
              <PrimaryButton label="Abrir no Maps" onPress={abrirMaps} />
              {erroMaps ? <Text style={styles.textoErro}>{erroMaps}</Text> : null}
            </>
          )}

          {isPendente && (
            <PrimaryButton
              label="Iniciar atendimento"
              onPress={iniciarAtendimento}
              variant="outline"
            />
          )}

          {isEmAndamento && (
            <>
              {erroFoto ? <Text style={styles.textoErro}>{erroFoto}</Text> : null}
              <PrimaryButton
                label="Concluir atendimento"
                onPress={concluirAtendimento}
                variant="outline"
              />
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '700',
    color: Colors.primary,
  },
  headerSpacer: {
    width: 32,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  kmLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  block: {
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  blockLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.label,
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  blockValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.3,
  },
  rowBlocks: {
    flexDirection: 'row',
    gap: 12,
  },
  blockHalf: {
    flex: 1,
  },
  obsText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  doneBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.doneBg,
    borderColor: Colors.done,
  },
  doneIcon: {
    marginTop: 14,
    alignSelf: 'flex-start',
  },
  doneDate: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.done,
  },
  uploadArea: {
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.inputBorder,
    borderStyle: 'dashed',
    paddingVertical: 32,
    alignItems: 'center',
    gap: 8,
  },
  uploadDone: {
    borderColor: Colors.done,
    borderStyle: 'solid',
    backgroundColor: Colors.doneBg,
  },
  uploadText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.label,
    letterSpacing: 0.8,
  },
  uploadDoneText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.done,
  },
  actions: {
    gap: 12,
    marginTop: 4,
  },
  textoErro: {
    fontSize: 12,
    color: Colors.critical,
    marginLeft: 2,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  notFoundText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  backLink: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '600',
  },
});
