# Proyecto Final — Back-End con Node.js

API REST para administrar el catálogo de productos de una tienda de bebidas.
Permite listar, consultar, crear, actualizar y eliminar productos, con autenticación mediante JWT y datos almacenados en Firebase Firestore.

**Deploy:** [back-end-node-js-proyecto-final-tab.vercel.app](https://back-end-node-js-proyecto-final-tab.vercel.app/)

## Tecnologías

- **Node.js** + **Express**: servidor y rutas
- **Firebase Firestore**: base de datos
- **JSON Web Token**: autenticación
- **CORS**, **body-parser** y **dotenv**

## Requisitos

- Node.js 20 o superior
- Un proyecto de Firebase con Firestore habilitado (las credenciales van en el `.env`)

## Instalación

```bash
git clone https://github.com/Luca-Tabaka/Back-End-Node-JS-ProyectoFinal-TabakaLuca.git
cd Back-End-Node-JS-ProyectoFinal-TabakaLuca
npm install
```

### Variables de entorno

Copiar el archivo `.env.example` como `.env` y completar las credenciales de un proyecto de Firebase con Firestore habilitado:

```
PORT=3000

FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=

JWT_SECRET=una_clave_larga_y_aleatoria_para_desarrollo
DEMO_EMAIL=admin@mondobebible.com
DEMO_PASSWORD=clave123
```

### Ejecución

```bash
npm run dev     # desarrollo
npm run start   # producción
```

El servidor queda disponible en `http://localhost:3000`.

## Autenticación

Las rutas que crean, modifican o eliminan productos están protegidas.

1. Hacer login con el usuario demo definido en el `.env`:

   `POST /auth/login`

   ```json
   {
     "email": "admin@mondobebible.com",
     "password": "clave123"
   }
   ```

   Respuesta:

   ```json
   { "token": "eyJhbGciOiJIUzI1NiIs..." }
   ```
2. Enviar el token en cada petición protegida, en el header:

   ```
   Authorization: Bearer <token>
   ```

El token dura una hora.

## Endpoints

| Método    | Ruta                     | Token | Descripción                  | Respuestas                      |
| ---------- | ------------------------ | ----- | ----------------------------- | ------------------------------- |
| `POST`   | `/auth/login`          | no    | Devuelve un token JWT         | 200 · 400 · 401               |
| `GET`    | `/api/products`        | no    | Lista todos los productos     | 200                             |
| `GET`    | `/api/products/:id`    | no    | Obtiene un producto por su ID | 200 · 404                      |
| `POST`   | `/api/products/create` | sí   | Crea un producto              | 201 · 400 · 401 · 403        |
| `PUT`    | `/api/products/:id`    | sí   | Actualiza un producto         | 200 · 400 · 401 · 403 · 404 |
| `DELETE` | `/api/products/:id`    | sí   | Elimina un producto           | 200 · 401 · 403 · 404        |

## Ejemplos de uso

### Listar productos

`GET /api/products`, sin token. Responde `200` con un array:

```json
[
  {
    "id": "YTfsgm8wlk6ntbLYF8Wp",
    "name": "Generica Stout 473 ml",
    "description": "Cerveza tipo Stout de origen x, suave y equilibrada.",
    "price": 1500,
    "category": "Cerveza",
    "subcategory": "Negra",
    "stock": 40
  }
]
```

### Obtener un producto por ID

`GET /api/products/YTfsgm8wlk6ntbLYF8Wp`, sin token. Responde `200` con el producto.

Si el ID no existe, responde `404`:

```json
{ "error": "Producto no encontrado" }
```

### Crear un producto

1. Obtener el token con `POST /auth/login`.
2. Enviar `POST /api/products/create` con el header y el body:

   ```
   Authorization: Bearer <token>
   Content-Type: application/json
   ```

   ```json
   {
     "name": "Generica Stout 473 ml",
     "description": "Cerveza tipo Stout de origen x, suave y equilibrada.",
     "price": 1500,
     "category": "Cerveza",
     "subcategory": "Negra",
     "stock": 40
   }
   ```
3. Respuesta `201 Created`:

   ```json
   {
     "id": "YTfsgm8wlk6ntbLYF8Wp",
     "name": "Generica Stout 473 ml",
     "description": "Cerveza tipo Stout de origen x, suave y equilibrada.",
     "price": 1500,
     "category": "Cerveza",
     "subcategory": "Negra",
     "stock": 40
   }
   ```

   Si falta un campo o tiene un valor inválido, responde `400`:

   ```json
   { "error": "El precio debe ser un número mayor a 0" }
   ```

### Actualizar un producto

`PUT /api/products/YTfsgm8wlk6ntbLYF8Wp` con los mismos headers que para crear. Hay que enviar el producto completo, con todos los campos, porque se valida igual que al crear:

```json
{
  "name": "Generica Stout 473 ml",
  "description": "Cerveza tipo Stout de origen x, suave y equilibrada.",
  "price": 1800,
  "category": "Cerveza",
  "subcategory": "Negra",
  "stock": 25
}
```

Responde `200` con el producto actualizado (incluido su `id`). Si el ID no existe responde `404`, y si algún campo es inválido, `400`.

### Eliminar un producto

`DELETE /api/products/YTfsgm8wlk6ntbLYF8Wp` con el header `Authorization: Bearer <token>`. No lleva body.

Respuesta `200`:

```json
{
  "message": "Producto eliminado correctamente",
  "product": {
    "id": "YTfsgm8wlk6ntbLYF8Wp",
    "name": "Generica Stout 473 ml",
    "...": "..."
  }
}
```

Si el ID no existe, responde `404`.

### Errores de autenticación

En las rutas protegidas, si no se envía el token responde `401`, y si el token es inválido o venció, `403`:

```json
{ "error": "Token no válido o expirado" }
```

## Reglas de validación

| Campo           | Tipo   | Regla                    |
| --------------- | ------ | ------------------------ |
| `name`        | string | obligatorio              |
| `description` | string | obligatorio              |
| `price`       | number | mayor a 0                |
| `category`    | string | obligatorio              |
| `subcategory` | string | obligatorio              |
| `stock`       | number | entero mayor o igual a 0 |


