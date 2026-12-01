
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar variables de entorno
const envPath = path.resolve(__dirname, "..", "db", ".env");
dotenv.config({ path: envPath });

console.log("Archivo .env:", envPath);
console.log("DATABASE_URL cargada:", !!process.env.DATABASE_URL);
console.log("PGHOST cargado:", !!process.env.PGHOST);
// Configuración de Express
const app = express();
const PORT = process.env.PORT || 8000;

// Configuración CORS
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://t3-react-eta.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());

// Conexión a PostgreSQL
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.PGSSLMODE === "disable"
          ? false
          : { rejectUnauthorized: false },
    })
  : new Pool({
      host: process.env.PGHOST,
      port: Number(process.env.PGPORT || 5432),
      database: process.env.PGDATABASE,
      user: process.env.PGUSER,
      password: process.env.PGPASSWORD,
      ssl:
        process.env.PGSSLMODE === "disable"
          ? false
          : { rejectUnauthorized: false },
    });

// Funciones de seguridad
async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function verifyPassword(password, hashed) {
  return bcrypt.compare(password, hashed);
}

// Validar correo electrónico
function isValidEmail(email) {
  return (
    typeof email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

// Ruta principal para comprobar la API
app.get("/", (req, res) => {
  res.json({
    message: "TaskFlow Backend funcionando correctamente",
    status: "OK",
  });
});

// REGISTRO DE USUARIOS
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};

    if (!name || !email || !password) {
      return res.status(400).json({
        detail: "Los campos name, email y password son obligatorios",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        detail: "El correo electrónico no tiene un formato válido",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await pool.query(
      "SELECT id FROM users WHERE email = $1 LIMIT 1",
      [normalizedEmail]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({
        detail: "El correo ya está registrado",
      });
    }

    const passwordHash = await hashPassword(password);
    const defaultRole = "usuario";

    const inserted = await pool.query(
      `
      INSERT INTO users (name, email, password_hash, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email, role
      `,
      [name.trim(), normalizedEmail, passwordHash, defaultRole]
    );

    return res.status(201).json({
      message: "Usuario registrado correctamente",
      user: inserted.rows[0],
    });
  } catch (err) {
    console.error("Error en /api/register:", err);

    return res.status(500).json({
      detail: "Error interno del servidor",
    });
  }
});

// INICIO DE SESIÓN
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password || !isValidEmail(email)) {
      return res.status(401).json({
        detail: "Correo o contraseña incorrectos",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const result = await pool.query(
      `
      SELECT id, name, email, password_hash, role
      FROM users
      WHERE email = $1
      LIMIT 1
      `,
      [normalizedEmail]
    );

    const user = result.rows[0];

    const isValid =
      user &&
      user.password_hash &&
      (await verifyPassword(password, user.password_hash));

    if (!isValid) {
      return res.status(401).json({
        detail: "Correo o contraseña incorrectos",
      });
    }

    return res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Error en /api/login:", err);

    return res.status(500).json({
      detail: "Error interno del servidor",
    });
  }
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`TaskFlow Backend escuchando en el puerto ${PORT}`);
});
