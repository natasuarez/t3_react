
import { useState } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useNavigate
} from 'react-router-dom'

import Navbar from './components/navbar'
import LoginForm from './components/loginform'
import RegisterForm from './components/registerform'

import Landing from './pages/landing'
import AdminDashboard from './pages/adminDashboard'
import UserDashboard from './pages/userDashboard'

import {
  Box,
  Button
} from '@mui/material'

import LogoutIcon from '@mui/icons-material/Logout'

const App = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [role, setRole] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser).role : null
  })

  const navigate = useNavigate()

  const handleLogin = (data) => {
    const user = data?.user || data

    if (!user) return

    setCurrentUser(user)
    setRole(user.role || null)
    localStorage.setItem('user', JSON.stringify(user))

    navigate(user.role === 'administrador' ? '/admin' : '/usuario')
  }

  const handleLogout = () => {
    setRole(null)
    setCurrentUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <>
      <Navbar />

      {currentUser && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            p: 2
          }}
        >
          <Button
            variant="outlined"
            color="error"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Cerrar sesión
          </Button>
        </Box>
      )}

      <Routes>
        <Route path="/" element={<Landing />} />

        <Route
          path="/login"
          element={
            <LoginForm onLoginSuccess={handleLogin} />
          }
        />

        <Route
          path="/register"
          element={
            <RegisterForm onLoginSuccess={handleLogin} />
          }
        />

        <Route
          path="/admin"
          element={
            role === 'administrador'
              ? <AdminDashboard />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/usuario"
          element={
            role === 'usuario'
              ? <UserDashboard user={currentUser} />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  )
}

export default App
