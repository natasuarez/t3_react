import { useState } from 'react'

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert
} from '@mui/material'

import { useNavigate } from 'react-router-dom'

import LockIcon from '@mui/icons-material/Lock'

const API_URL = 'http://127.0.0.1:8000'

const LoginForm = ({ onLogin }) => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Todos los campos son obligatorios')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim(),
          password
        })
      })
       console.log("hola", response)

      const data = await response.json()

      if (!response.ok) {
        setError(data.detail || 'Correo o contraseña incorrectos')
        return
      }

      const loggedUser = data.user
      const resolvedRole =
        loggedUser?.role_name || (loggedUser?.role_id === 1 ? 'administrador' : 'usuario')

      if (onLogin) {
        onLogin(loggedUser)
      }

      if (resolvedRole === 'administrador') {
        navigate('/admin')
      } else {
        navigate('/usuario')
      }
    } catch {
      setError('No se pudo conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '85vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2
      }}
    >
      <Card sx={{ width: 420, maxWidth: '100%' }} elevation={5}>
        <CardContent sx={{ p: 4 }}>
          <Box textAlign="center">
            <LockIcon color="primary" sx={{ fontSize: 55 }} />

            <Typography variant="h4" fontWeight="bold">
              Iniciar sesión
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Ingresa tus datos para continuar
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleLogin}
            disabled={loading}
            sx={{ mt: 3, py: 1.5 }}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </CardContent>
      </Card>
    </Box>
  )
}

export default LoginForm