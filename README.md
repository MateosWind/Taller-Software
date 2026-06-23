# EcoMarket

Plataforma de comercio electrónico de productos ecológicos y sostenibles.
Trabajo Práctico Integrador — **Taller de Construcción de Software (INF243)** · 1B 2026.

La aplicación tiene dos partes: una API REST en **Spring Boot** y un frontend en **React**.

## Integrantes

| Nombre |  |
|--------|------------------|
| Mateo Gonzalez 46260419 dni

## Tecnologías

- **Backend:** Spring Boot 3.4, Spring Data JPA / Hibernate, PostgreSQL
- **Frontend:** React 18 (componentes funcionales, Hooks), Vite
- **Comunicación:** API REST — JSON sobre HTTP
- **Pruebas de API:** Postman (`EcoMarket.postman_collection.json`)

## Requisitos previos

- Java 21
- Node.js 18 o superior
- PostgreSQL corriendo en `localhost:5433`

## Base de datos

El backend espera una base llamada `ecomarket`. Para crearla:

```sql
CREATE DATABASE ecomarket;
```

La conexión está en `backend/src/main/resources/application.properties`
(usuario `postgres`, puerto `5433`). La contraseña se toma de la variable de
entorno `DB_PASSWORD`, así no queda escrita en el repo. Antes de levantar el
backend hay que definirla:

```bash
# Windows (PowerShell)
$env:DB_PASSWORD = "tu_password"
# Linux / Mac
export DB_PASSWORD=tu_password
```

En IntelliJ se puede cargar en la configuración de ejecución (Run → Edit
Configurations → Environment variables). Ajustar usuario/puerto si tu
instalación usa otros valores.

Las tablas se crean solas al iniciar (Hibernate `ddl-auto=update`) y el catálogo
se carga con productos de ejemplo la primera vez (ver `CargaInicial.java`).

## Cómo ejecutar

### Backend (puerto 8080)

```bash
cd backend
./mvnw spring-boot:run        
```

### Frontend (puerto 5173)

```bash
cd frontend
npm install
npm run dev
```

Abrir http://localhost:5173 en el navegador. El backend debe estar levantado.

## Endpoints de la API

Base: `http://localhost:8080/api`

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/productos` | Listar productos del catálogo |
| GET | `/productos/{id}` | Detalle de un producto |
| POST | `/productos` | Crear producto |
| PUT | `/productos/{id}` | Modificar producto |
| DELETE | `/productos/{id}` | Eliminar producto |
| GET | `/carrito` | Ver carrito y total |
| POST | `/carrito/items` | Agregar producto al carrito |
| PUT | `/carrito/items/{itemId}` | Cambiar cantidad de un ítem |
| DELETE | `/carrito/items/{itemId}` | Quitar un ítem |
| DELETE | `/carrito` | Vaciar el carrito |
| POST | `/ordenes` | Confirmar el carrito como pedido |
| GET | `/ordenes` | Historial de pedidos |
| GET | `/ordenes/{id}` | Detalle de un pedido |

La colección de Postman incluye ejemplos de cada uno.

## Estructura del proyecto

```
backend/    API REST (controladores → servicios → repositorios, entidades JPA)
frontend/   App React (componentes funcionales + Hooks)
EcoMarket.postman_collection.json
```

