# electronicart — tienda online

## Qué incluye
- Diseño adaptable a celular y computadora.
- Catálogo de ejemplo, categorías y buscador.
- Carrito con cantidades y total; se conserva en el navegador.
- Endpoint de servidor para iniciar Checkout Pro de Mercado Pago.

## Importante antes de vender
La tienda es una base funcional, pero **no está lista para cobrar dinero real hasta configurar y probar Mercado Pago y publicarla en un servidor HTTPS**. Los artículos, precios, textos y condiciones son demostrativos. Reemplazalos por tu catálogo real.

## Ejecutar localmente
Necesitás Node.js 18 o superior.

1. Abrí una terminal dentro de esta carpeta.
2. Ejecutá `npm install`.
3. Copiá `.env.example` a `.env` y completá `MP_ACCESS_TOKEN` con el Access Token privado de tu cuenta de Mercado Pago.
4. Ejecutá `npm start`.
5. Abrí `http://localhost:3000`.

No subas `.env` a internet ni compartas tu Access Token. Para probar pagos, usá credenciales y usuarios de prueba de Mercado Pago.

## Para ponerla online
Necesitás hosting que ejecute Node.js, dominio y HTTPS. Configurá las variables de entorno en el panel del hosting. Cambiá SUCCESS_URL, FAILURE_URL y PENDING_URL por URLs reales de tu dominio.

## Pendiente para producción
- Reemplazar productos y precios tanto en `public/index.html` como en `server.js`.
- Agregar datos de contacto, políticas de envío, cambios/devoluciones y privacidad.
- Agregar notificaciones webhook de Mercado Pago y validar pagos en el servidor antes de marcar pedidos como pagados o despachar productos.
- Persistir pedidos en una base de datos y administrar stock.
- No confiar en precios enviados por el navegador: el servidor debe ser la fuente única del catálogo/precios.
