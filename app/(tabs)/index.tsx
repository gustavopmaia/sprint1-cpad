import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/src/theme/colors';
import { useOrders } from '@/src/context/OrdersContext';
import OrderCard from '@/src/components/OrderCard';

export default function OrdensScreen() {
  const { orders } = useOrders();

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Lista de Ordens</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <OrderCard order={item} onPress={() => router.push(`/order/${item.id}`)} />
        )}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.vazioTexto}>Nenhuma ordem em aberto.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  cabecalho: {
    paddingHorizontal: 16,
    paddingVertical: 18,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
    textAlign: 'center',
  },
  lista: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  vazio: {
    alignItems: 'center',
    paddingTop: 80,
  },
  vazioTexto: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
});
