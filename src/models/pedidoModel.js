const pedidos = [];

const guardarPedido = (pedido) => {
  pedidos.push(pedido);
};

const obtenerPedidos = () => {
  return pedidos;
};

export default {
  guardarPedido,
  obtenerPedidos
};