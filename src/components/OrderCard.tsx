import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';
import { ServiceOrder } from '../types';
import StatusBadge from './StatusBadge';

interface Props {
  order: ServiceOrder;
  onPress: () => void;
  showStatus?: boolean;
}

export default function OrderCard({ order, onPress, showStatus = false }: Props) {
  const kmLabel = `km ${order.kmInicial} - ${order.kmFinal}`;
  const badgeValue = showStatus ? order.status : order.prioridade;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.header}>
        <View>
          <Text style={styles.roadLabel}>RODOVIA</Text>
          <Text style={styles.roadValue}>{order.rodovia}</Text>
        </View>
        <StatusBadge value={badgeValue} />
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>EXTENSÃO</Text>
          <Text style={styles.footerValue}>{kmLabel}</Text>
        </View>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>TIPO</Text>
          <Text style={styles.footerValue}>{order.tipoRocada}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  roadLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.label,
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  roadValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -0.3,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    gap: 32,
  },
  footerItem: {
    flex: 1,
  },
  footerLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.label,
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  footerValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
});
