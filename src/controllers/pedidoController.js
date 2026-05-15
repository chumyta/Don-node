import pedidoModel from "../models/pedidoModel.js";

const precios = {
  Chica: {
    base: 3990,
    extra: 500
  },
  Mediana: {
    base: 5990,
    extra: 800
  },
  Grande: {
    base: 8490,
    extra: 1200
  }
};

const registrarPedido = (req, res) => {

  const { cliente, tamano, cantidad } = req.body;

  let ingredientes = req.body.ingredientes || [];

  if (!Array.isArray(ingredientes)) {
    ingredientes = [ingredientes];
  }

  // VALIDACIÓN EXTRA
  if (ingredientes.length < 1) {

    return res.send(`
      <h1>Error</h1>
      <p>Debe seleccionar al menos un ingrediente</p>
      <a href="/">Volver</a>
    `);
  }

  const cantidadIngredientes = ingredientes.length;

  const extras = Math.max(cantidadIngredientes - 3, 0);

  const precioUnitario =
    precios[tamano].base +
    (extras * precios[tamano].extra);

  const total = precioUnitario * Number(cantidad);

  const pedido = {
    cliente,
    tamano,
    ingredientes,
    precioUnitario,
    cantidad,
    total
  };

  pedidoModel.guardarPedido(pedido);

  // RESUMEN ANTES DE REDIRIGIR
  res.send(`
    <!DOCTYPE html>
    <html lang="es">

    <head>

      <meta charset="UTF-8">

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      >

      <title>Resumen</title>

      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
      >

    </head>

    <body>

      <div class="container mt-5">

        <div class="row justify-content-center">

          <div class="col-md-8">

            <div class="card shadow">

              <div class="card-body">

                <h1 class="text-center mb-4">
                  Resumen del Pedido
                </h1>

                <p>
                  <strong>Cliente:</strong>
                  ${cliente}
                </p>

                <p>
                  <strong>Tamaño:</strong>
                  ${tamano}
                </p>

                <p>
                  <strong>Ingredientes:</strong>
                  ${ingredientes.join(", ")}
                </p>

                <p>
                  <strong>Precio unitario:</strong>
                  $${precioUnitario}
                </p>

                <p>
                  <strong>Cantidad:</strong>
                  ${cantidad}
                </p>

                <p>
                  <strong>Total:</strong>
                  $${total}
                </p>

                <div class="d-grid gap-2">

                  <a
                    href="/pedidos"
                    class="btn btn-success"
                  >
                    Ver lista de pedidos
                  </a>

                  <a
                    href="/"
                    class="btn btn-secondary"
                  >
                    Volver al formulario
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </body>

    </html>
  `);
};

const listarPedidos = (req, res) => {

  const pedidos = pedidoModel.obtenerPedidos();

  let totalAcumulado = 0;

  let pedidoMasCaro = null;

  pedidos.forEach(pedido => {

    totalAcumulado += pedido.total;

    if (
      !pedidoMasCaro ||
      pedido.total > pedidoMasCaro.total
    ) {
      pedidoMasCaro = pedido;
    }
  });

  let filas = pedidos.map(pedido => {

    return `
      <tr>
        <td>${pedido.cliente}</td>
        <td>${pedido.tamano}</td>
        <td>${pedido.ingredientes.join(", ")}</td>
        <td>$${pedido.precioUnitario}</td>
        <td>${pedido.cantidad}</td>
        <td>$${pedido.total}</td>
      </tr>
    `;
  }).join("");

  res.send(`
    <!DOCTYPE html>

    <html lang="es">

    <head>

      <meta charset="UTF-8">

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      >

      <title>Pedidos</title>

      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
      >

    </head>

    <body>

      <nav class="navbar navbar-dark bg-dark">

        <div class="container">

          <a class="navbar-brand" href="/">
            Pizzería Don Node
          </a>

        </div>

      </nav>

      <div class="container mt-5">

        <h1 class="text-center mb-4">
          Lista de Pedidos
        </h1>

        <div class="table-responsive">

          <table class="table table-bordered table-striped">

            <thead class="table-dark">

              <tr>
                <th>Nombre</th>
                <th>Tamaño</th>
                <th>Ingredientes</th>
                <th>Precio Unitario</th>
                <th>Cantidad</th>
                <th>Total</th>
              </tr>

            </thead>

            <tbody>

              ${filas}

            </tbody>

          </table>

        </div>

        <div class="alert alert-primary">

          <h4>
            Total acumulado:
            $${totalAcumulado}
          </h4>

        </div>

        ${
          pedidoMasCaro
          ? `
            <div class="alert alert-warning">

              <h4>Pedido más caro</h4>

              <p>
                Cliente:
                ${pedidoMasCaro.cliente}
              </p>

              <p>
                Total:
                $${pedidoMasCaro.total}
              </p>

            </div>
          `
          : ""
        }

        <a
          href="/"
          class="btn btn-secondary"
        >
          Volver al formulario
        </a>

      </div>

    </body>

    </html>
  `);
};

export default {
  registrarPedido,
  listarPedidos
};