import React, { createContext, useContext, useState } from 'react';
import { ServiceOrder } from '../types';
import { initialOrders, initialHistory } from '../data/mockOrders';

interface OrdersContextType {
  orders: ServiceOrder[];
  history: ServiceOrder[];
  startOrder: (id: string) => void;
  attachPhoto: (id: string) => void;
  completeOrder: (id: string) => void;
  getOrder: (id: string) => ServiceOrder | undefined;
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<ServiceOrder[]>(initialOrders);
  const [history, setHistory] = useState<ServiceOrder[]>(initialHistory);

  const startOrder = (id: string) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id
          ? { ...order, status: 'EM_ANDAMENTO', iniciadoEm: new Date().toISOString() }
          : order
      )
    );
  };

  const attachPhoto = (id: string) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, fotoAnexada: true } : order
      )
    );
  };

  const completeOrder = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (!order) return;
    const completed: ServiceOrder = {
      ...order,
      status: 'FEITO',
      concluidoEm: new Date().toISOString(),
    };
    setOrders(prev => prev.filter(o => o.id !== id));
    setHistory(prev => [completed, ...prev]);
  };

  const getOrder = (id: string): ServiceOrder | undefined => {
    return orders.find(o => o.id === id) ?? history.find(o => o.id === id);
  };

  return (
    <OrdersContext.Provider value={{ orders, history, startOrder, attachPhoto, completeOrder, getOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) throw new Error('useOrders must be used within OrdersProvider');
  return context;
}
