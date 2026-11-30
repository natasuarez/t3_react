import { useState } from 'react'
import { Box, Card, CardContent, Typography, TextField, Button, Alert } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const API_URL = 'http://127.0.0.1:8000'

const RegisterForm = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password) {
      setError('Todos los campos son obligatorios')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.detail || 'No se pudo completar el registro')
        return
      }

      setSuccess('Cuenta creada como usuario. Ya puedes iniciar sesión.')
      setTimeout(() => navigate('/login'), 1000)
    } catch {
      setError('No se pudo conectar con el servidor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '85vh', display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
      <Card sx={{ width: 420, maxWidth: '100%' }} elevation={5}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight="bold" textAlign="center">
            Crear cuenta
          </Typography>
          <Typography color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
            Regístrate para usar TaskFlow
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          <TextField fullWidth label="Nombre" value={name} onChange={(e) => setName(e.target.value)} margin="normal" />
          <TextField fullWidth label="Correo electrónico" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" />
          <TextField fullWidth label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" />

          <Button fullWidth variant="contained" size="large" onClick={handleRegister} disabled={loading} sx={{ mt: 3, py: 1.5 }}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </Button>
        </CardContent>
      </Card>
    </Box>
  )
}

export default RegisterForm