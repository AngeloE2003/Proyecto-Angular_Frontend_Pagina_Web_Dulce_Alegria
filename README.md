
# 🍰 Dulce Alegría - Frontend

Frontend del sistema E-Commerce para la pastelería "Dulce Alegría". Desarrollado como una Aplicación Web de Página Única (SPA) utilizando **Angular 17+** con *Standalone Components*, **Signals** y **Bootstrap**. Este proyecto consume una API REST para gestionar la tienda virtual de los clientes y un Dashboard administrativo.

## 🚀 Características Principales
* **Catálogo Dinámico:** Navegación por categorías de productos (Pasteles, Bocaditos, Postres y Promociones) conectada a la base de datos.
* **Carrito de Compras:** Selección y revisión de pedidos para la entrega.
* **Autenticación y Registro:** Gestión de sesión de usuarios y registro de clientes, incluyendo protección de rutas administrativas mediante *Guards* y JWT.
* **Dashboard Administrativo:** Panel de control interactivo con indicadores clave (KPIs), gráficas de ventas y tabla de pedidos recientes.
* **Diseño Responsivo:** Experiencia de usuario optimizada y orientada al comercio electrónico.

## 🛠️ Tecnologías Utilizadas
* **Framework:** Angular 17+ (TypeScript, HTML, CSS).
* **Estilos:** Bootstrap y variables CSS personalizadas (Design Tokens).
* **Iconos:** Font Awesome.
* **Reactividad:** Estado manejado con *Signals* y la nueva sintaxis de Control Flow (`@for`, `@if`).

## 📂 Estructura Principal
Todo el código principal se aloja en `src/app/` y se divide en:
* `/paginas`: Agrupa las vistas principales (inicio, carrito, pasteles, postres, bocaditos, dashboard, registro e iniciar-sesion).
* `/services`: Contiene la lógica de conexión con la API REST, autenticación y gestión del carrito.
* `/models`: Interfaces de TypeScript estructuradas como espejos exactos de los DTOs del backend.
* `/layout`: Componentes de envoltura globales (Navbar y Footer).

## ⚙️ Requisitos Previos
* **Node.js** (v20+ recomendado o compatible con npm 11.9.0)
* **Angular CLI**

## 💻 Instalación y Ejecución en Desarrollo

1. **Instalar dependencias:**
   Abre una terminal en la carpeta raíz del proyecto y ejecuta:
   ```bash
   npm install
   ```

2. **Iniciar el servidor local:**
   ```bash
   ng serve
   ```

3. Abre tu navegador y accede a [http://localhost:4200/](http://localhost:4200/).

## 🏗️ Compilar el proyecto (Producción)
Para generar una versión optimizada lista para producción, ejecuta:
```bash
ng build
```
*(Los archivos compilados se generarán en la carpeta `dist/`)*.

---
**Nota:** Este repositorio contiene únicamente el código del frontend. La lógica del negocio, las conexiones a la base de datos (MySQL) y la seguridad de la API se manejan en un repositorio separado (Backend en Spring Boot).
