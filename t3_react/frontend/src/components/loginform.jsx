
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const LoginForm = ({ onLoginSuccess }) => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const [openForgot, setOpenForgot] = useState(false)
  const [recoveryEmail, setRecoveryEmail] = useState('')
  const [recoverySent, setRecoverySent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Completa tu correo y contraseña.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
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
        setErrorMsg(data.detail || data.message || 'Correo o contraseña incorrectos.')
        return
      }

      if (!data.user) {
        setErrorMsg('El servidor no devolvió los datos del usuario.')
        return
      }

      localStorage.setItem('user', JSON.stringify(data.user))

      if (data.access_token) {
        localStorage.setItem('token', data.access_token)
      }

      if (onLoginSuccess) {
        onLoginSuccess(data)
      } else {
        navigate(data.user.role === 'administrador' ? '/admin' : '/usuario')
      }

    } catch (error) {
      console.error('Error al iniciar sesión:', error)
      setErrorMsg('No se pudo conectar con el servidor. Verifica la API o tu conexión.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotSubmit = (e) => {
    e.preventDefault()

    if (!recoveryEmail.trim()) return

    setRecoverySent(true)
  }

  const handleCloseForgot = () => {
    setOpenForgot(false)
    setRecoverySent(false)
    setRecoveryEmail('')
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
          maxWidth: 420,
          borderRadius: 4,
          border: '1px solid #E2E8F0',
          boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
          bgcolor: '#FFFFFF',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} color="text.primary" gutterBottom>
            Iniciar sesión
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Accede a tu espacio de trabajo en TaskFlow.
          </Typography>

          {errorMsg && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
              {errorMsg}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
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
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{ mb: 1 }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2.5 }}>
              <Link
                component="button"
                type="button"
                variant="body2"
                underline="hover"
                onClick={() => setOpenForgot(true)}
                sx={{ color: '#EA580C', fontWeight: 600 }}
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </Box>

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
              {loading ? 'Ingresando...' : 'Entrar'}
            </Button>
          </Box>

          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            spacing={1}
            sx={{ mt: 3, pt: 2, borderTop: '1px solid #F1F5F9' }}
          >
            <Typography variant="body2" color="text.secondary">
              ¿No tienes cuenta?
            </Typography>

            <Button
              component={RouterLink}
              to="/register"
              variant="outlined"
              size="small"
              sx={{
                fontWeight: 600,
                borderColor: '#0D9488',
                color: '#0D9488',
                '&:hover': {
                  borderColor: '#0F766E',
                  bgcolor: '#F0FDFA',
                },
              }}
            >
              Crear cuenta
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Dialog open={openForgot} onClose={handleCloseForgot} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 700 }}>
          Recuperar contraseña
        </DialogTitle>

        <Box component="form" onSubmit={handleForgotSubmit}>
          <DialogContent>
            {recoverySent ? (
              <Alert severity="success" sx={{ borderRadius: 2 }}>
                Si el correo <strong>{recoveryEmail}</strong> está registrado,
                recibirás instrucciones para restablecer tu contraseña.
              </Alert>
            ) : (
              <>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Escribe el correo asociado a tu cuenta para solicitar el restablecimiento.
                </Typography>

                <TextField
                  fullWidth
                  type="email"
                  label="Correo electrónico"
                  value={recoveryEmail}
                  onChange={(e) => setRecoveryEmail(e.target.value)}
                  required
                />
              </>
            )}
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={handleCloseForgot} color="inherit">
              Cerrar
            </Button>

            {!recoverySent && (
              <Button
                type="submit"
                variant="contained"
                sx={{ bgcolor: '#EA580C', '&:hover': { bgcolor: '#C2410C' } }}
              >
                Enviar solicitud
              </Button>
            )}
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  )
}

export default LoginForm
