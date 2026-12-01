# TaskFlow

Aplicación web para gestionar tareas de manera sencilla y organizada. Permite crear una cuenta, iniciar sesión y acceder a un espacio de trabajo personal.

## 🚀 Enlaces del proyecto

- **Frontend (Vercel):** https://t3-react-eta.vercel.app
- **Backend (Render):** https://t3-react.onrender.com
- **Base de datos (Neon PostgreSQL):** https://neon.tech/

## 🛠️ Tecnologías utilizadas

### Frontend
- React
- Vite
- Material UI
- React Router

### Backend
- Node.js
- Express
- PostgreSQL
- bcrypt
- CORS
- dotenv

### Base de datos
- Neon PostgreSQL

## 📁 Estructura del proyecto

```text
t3_react/
│
├── backend/
│   ├── db/
│   │   └── .env
│   ├── src/
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── vite.config.js
```

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd t3_react
```

### 2. Configurar el backend

```bash
cd backend
npm install
```

Crear el archivo de variables de entorno que utiliza el backend y configurar:

```env
DATABASE_URL=TU_CADENA_DE_CONEXION_NEON
PORT=8000
```

Iniciar el servidor:

```bash
node src/server.js
```

### 3. Configurar el frontend

En otra terminal:

```bash
cd frontend
npm install
```

Crear el archivo `.env` dentro de `frontend`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Iniciar React:

```bash
npm run dev
```

## ☁️ Despliegue

- El frontend está desplegado en Vercel.
- El backend está desplegado en Render.
- La base de datos PostgreSQL está alojada en Neon.

## 🔐 Seguridad

- Las credenciales de la base de datos se almacenan en variables de entorno.
- El archivo `.env` no debe subirse al repositorio.
- Las contraseñas de los usuarios deben almacenarse cifradas mediante hashing.
- Las variables privadas deben configurarse directamente en Render y no en el código fuente.

## 👩‍💻 Proyecto

**TaskFlow** — Aplicación web para la gestión y organización de tareas.
