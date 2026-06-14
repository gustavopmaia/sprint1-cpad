import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Priority, OrderStatus } from '../types';

type BadgeValue = Priority | OrderStatus;

const badges: Record<BadgeValue, { fundo: string; cor: string; rotulo: string }> = {
  CRÍTICO: { fundo: Colors.criticalBg, cor: Colors.critical, rotulo: 'CRÍTICO' },
  URGENTE: { fundo: Colors.urgentBg, cor: Colors.urgent, rotulo: 'URGENTE' },
  ALERTA: { fundo: Colors.alertBg, cor: Colors.alert, rotulo: 'ALERTA' },
  PENDENTE: { fundo: Colors.border, cor: Colors.textSecondary, rotulo: 'PENDENTE' },
  EM_ANDAMENTO: { fundo: Colors.inProgress, cor: Colors.textLight, rotulo: 'EM ANDAMENTO' },
  FEITO: { fundo: Colors.done, cor: Colors.textLight, rotulo: 'FEITO' },
};

const prioridades: BadgeValue[] = ['CRÍTICO', 'URGENTE', 'ALERTA'];

export default function StatusBadge({ value }: { value: BadgeValue }) {
  const { fundo, cor, rotulo } = badges[value];

  return (
    <View style={[styles.badge, { backgroundColor: fundo }]}>
      {prioridades.includes(value) && (
        <Ionicons name="remove-circle-outline" size={13} color={cor} style={styles.icone} />
      )}
      <Text style={[styles.texto, { color: cor }]}>{rotulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  icone: {
    marginRight: 4,
  },
  texto: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
