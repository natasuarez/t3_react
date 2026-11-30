import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from '@mui/material'

import { Link } from 'react-router-dom'

import TaskAltIcon from '@mui/icons-material/TaskAlt'

const Navbar = () => {

  return (
    <AppBar position="static">
      <Toolbar>

        <TaskAltIcon sx={{ mr: 1 }} />

        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: 'bold' }}
        >
          TaskFlow
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>

          <Button
            color="inherit"
            component={Link}
            to="/"
          >
            Inicio
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/login"
          >
            Iniciar sesión
          </Button>

        </Box>

      </Toolbar>
    </AppBar>
  )
}

export default Navbar