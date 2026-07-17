Dulce Alegría - Frontend
Frontend del proyecto de e-commerce para la pastelería Dulce Alegría, desarrollado con Angular 21.

Descripción
Esta aplicación web ofrece una experiencia de tienda en línea con:

Catálogo de productos: pasteles, bocaditos, postres y más.
Página de inicio y navegación por categorías.
Carrito de compras para seleccionar y revisar pedidos.
Inicio de sesión y registro de usuarios.
Consumo de API REST para mostrar productos, categorías y pedidos.
Diseño responsivo y orientado al comercio electrónico.
Requisitos
Node.js 20+ (o compatible con npm 11.9.0)
Angular CLI
Instalación
En la carpeta del proyecto, ejecuta:

Ejecución en desarrollo
Para iniciar el servidor local:

Abre http://localhost:4200/ en el navegador.

Compilar el proyecto
Para crear una versión lista para producción:

Los archivos compilados se generan en la carpeta dist/.

Pruebas
Para ejecutar pruebas unitarias con Vitest:

Estructura principal
app contiene los componentes, páginas, servicios y rutas.
paginas agrupa las vistas principales como inicio, carrito, pasteles, postres, bocaditos, dashboard, registro e iniciar-sesion.
services contiene la lógica de conexión con la API y gestión del carrito, autenticación y datos.
Nota
Este repositorio contiene únicamente el frontend. El backend se maneja en un proyecto separado.
