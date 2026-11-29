const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.use(express.static(path.join(__dirname, "public")));

const products = {
  1: { title: "Auriculares inalámbricos", unit_price: 45999 },
  2: { title: "Smartwatch deportivo", unit_price: 68999 },
  3: { title: "Parlante Bluetooth", unit_price: 52999 },
  4: { title: "Teclado mecánico RGB", unit_price: 79999 },
  5: { title: "Mouse gamer", unit_price: 34999 },
  6: { title: "Cargador USB-C", unit_price: 18999 },
  7: { title: "Cámara web HD", unit_price: 41999 },
  8: { title: "Joystick inalámbrico", unit_price: 64999 }
};

app.post("/api/create_preference", async (req, res) => {
  try {
    if (!process.env.MP_ACCESS_TOKEN) {
      return res.status(503).json({ error: "Falta configurar MP_ACCESS_TOKEN en el servidor." });
    }
    const items = (req.body.items || []).map(({ id, quantity }) => {
      const p = products[Number(id)];
      if (!p || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        throw new Error("Producto o cantidad inválidos.");
      }
      return { title: p.title, quantity, unit_price: p.unit_price, currency_id: "ARS" };
    });
    if (!items.length) return res.status(400).json({ error: "El carrito está vacío." });

    const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.MP_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items,
        back_urls: {
          success: process.env.SUCCESS_URL || "https://tu-dominio.com/estado-pago?resultado=exito",
          failure: process.env.FAILURE_URL || "https://tu-dominio.com/estado-pago?resultado=error",
          pending: process.env.PENDING_URL || "https://tu-dominio.com/estado-pago?resultado=pendiente"
        },
        auto_return: "approved"
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: data.message || "Mercado Pago rechazó la solicitud." });
    res.json({ init_point: data.init_point });
  } catch (error) {
    res.status(400).json({ error: error.message || "Error al crear el pago." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`electronicart listo en http://localhost:${port}`));
