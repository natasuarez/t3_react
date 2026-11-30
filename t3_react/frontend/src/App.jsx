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

  const [role, setRole] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)

  const navigate = useNavigate()

  const handleLogin = (userOrRole) => {
    if (typeof userOrRole === 'string') {
      setRole(userOrRole)
    } else {
      setCurrentUser(userOrRole || null)
      setRole(userOrRole?.role || null)
    }
  }

  const handleLogout = () => {
    setRole(null)
    setCurrentUser(null)
    navigate('/')
  }

  return (

    <>

      <Navbar />

      {role && (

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
          element={<LoginForm onLogin={handleLogin} />}
        />

        <Route
          path="/register"
          element={<RegisterForm />}
        />

        <Route
          path="/admin"
          element={
            role === 'administrador'
              ? <AdminDashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/usuario"
          element={
            role === 'usuario'
              ? <UserDashboard user={currentUser} />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </>

  )

}

export default App