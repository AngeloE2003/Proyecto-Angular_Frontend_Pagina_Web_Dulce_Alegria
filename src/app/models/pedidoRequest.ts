export interface ItemPedidoRequest {
  id_producto: number;
  cantidad: number;
}

export interface PedidoRequest {
  items: ItemPedidoRequest[];
}

export interface PedidoResponse {
  id_pedido: number;
  total: number;
  estado: string;
  fecha_pedido: string;
}
