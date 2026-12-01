
import { useState } from 'react'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
  Alert,
  Link,
} from '@mui/material'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const RegisterForm = ({ onLoginSuccess }) => {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Completa todos los campos obligatorios.')
      return
    }

    if (password !== confirmPassword) {
      setErrorMsg('Las contraseñas no coinciden.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      })

      let data = {}

      try {
        data = await response.json()
      } catch {
        data = {}
      }

      if (!response.ok) {
        setErrorMsg(data.detail || data.message || 'No se pudo completar el registro.')
        return
      }

      if (!data.user) {
        setErrorMsg('La cuenta se creó, pero el servidor no devolvió los datos del usuario.')
        return
      }

      localStorage.setItem('user', JSON.stringify(data.user))

      if (data.access_token) {
        localStorage.setItem('token', data.access_token)
      }

      setSuccessMsg('Cuenta creada con éxito. Entrando a tu espacio...')

      if (onLoginSuccess) {
        onLoginSuccess(data)
      } else {
        navigate(data.user.role === 'administrador' ? '/admin' : '/usuario')
      }

    } catch (error) {
      console.error('Error al registrarse:', error)
      setErrorMsg('No se pudo conectar con el servidor. Verifica la API o tu conexión.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
        background: 'linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 55%, #FFF7ED 100%)',
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 430,
          borderRadius: 4,
          border: '1px solid #E2E8F0',
          boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
          bgcolor: '#FFFFFF',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} color="text.primary" gutterBottom>
            Crear cuenta
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Regístrate para empezar a gestionar tus tareas.
          </Typography>

          {errorMsg && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {errorMsg}
            </Alert>
          )}

          {successMsg && (
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
              {successMsg}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nombre completo"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              type="email"
              label="Correo electrónico"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              type="password"
              label="Contraseña"
              placeholder="Crea una contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              type="password"
              label="Confirmar contraseña"
              placeholder="Repite tu contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              sx={{ mb: 2.5 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                py: 1.3,
                fontWeight: 700,
                bgcolor: '#0D9488',
                '&:hover': { bgcolor: '#0F766E' },
              }}
            >
              {loading ? 'Creando cuenta...' : 'Registrarse'}
            </Button>
          </Box>

          <Stack
            direction="row"
            justifyContent="center"
            spacing={0.5}
            sx={{ mt: 3, pt: 2, borderTop: '1px solid #F1F5F9' }}
          >
            <Typography variant="body2" color="text.secondary">
              ¿Ya tienes cuenta?
            </Typography>

            <Link
              component={RouterLink}
              to="/login"
              variant="body2"
              underline="hover"
              sx={{ color: '#0D9488', fontWeight: 700 }}
            >
              Inicia sesión
            </Link>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}

export default RegisterForm
