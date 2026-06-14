export type Priority = 'CRÍTICO' | 'URGENTE' | 'ALERTA';
export type OrderStatus = 'PENDENTE' | 'EM_ANDAMENTO' | 'FEITO';
export type MowingType = 'Apenas manual' | 'Mecanizado';
export type Side = 'NORTE' | 'SUL';

export interface ServiceOrder {
  id: string;
  rodovia: string;
  kmInicial: number;
  kmFinal: number;
  extensaoMetros: number;
  lado: Side;
  tipoRocada: MowingType;
  prioridade: Priority;
  status: OrderStatus;
  observacao: string;
  coordenadas: {
    latitude: number;
    longitude: number;
  };
  dataLimite: string;
  fotoAnexada: boolean;
  iniciadoEm?: string;
  concluidoEm?: string;
}
