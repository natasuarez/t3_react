import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent
} from '@mui/material'

import { Link } from 'react-router-dom'

import TaskAltIcon from '@mui/icons-material/TaskAlt'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

const Landing = () => {

  return (
    <>

      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2, #7c4dff)',
          color: 'white',
          py: 10,
          textAlign: 'center'
        }}
      >

        <Container maxWidth="md">

          <TaskAltIcon sx={{ fontSize: 65 }} />

          <Typography variant="h2" fontWeight="bold" gutterBottom>
            Bienvenido a TaskFlow
          </Typography>

          <Typography variant="h6" sx={{ mb: 4 }}>
            Organiza tu tiempo, administra tus tareas
            y alcanza todas tus metas.
          </Typography>


          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              color="inherit"
              component={Link}
              to="/login"
              sx={{
                color: '#1976d2',
                px: 4,
                py: 1.5,
                fontWeight: 'bold'
              }}
            >
              Comenzar ahora
            </Button>

            <Button
              variant="outlined"
              color="inherit"
              component={Link}
              to="/register"
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 'bold',
                borderColor: 'white'
              }}
            >
              Crear cuenta
            </Button>
          </Box>

        </Container>

      </Box>

      <Container sx={{ py: 7 }}>

        <Typography
          variant="h4"
          textAlign="center"
          fontWeight="bold"
          gutterBottom
        >
          ¿Qué puedes hacer con TaskFlow?
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          sx={{ mb: 5 }}
        >
          Una plataforma diseñada para mejorar tu organización.
        </Typography>

        <Grid container spacing={3}>

          <Grid item xs={12} md={4}>
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>

                <TaskAltIcon
                  color="primary"
                  sx={{ fontSize: 50 }}
                />

                <Typography variant="h6" fontWeight="bold">
                  Organiza tus tareas
                </Typography>

                <Typography color="text.secondary">
                  Mantén todas tus actividades organizadas
                  en un solo lugar.
                </Typography>

              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>

                <AccessTimeIcon
                  color="primary"
                  sx={{ fontSize: 50 }}
                />

                <Typography variant="h6" fontWeight="bold">
                  Aprovecha tu tiempo
                </Typography>

                <Typography color="text.secondary">
                  Administra mejor tu tiempo y cumple
                  tus pendientes.
                </Typography>

              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>

                <TrendingUpIcon
                  color="primary"
                  sx={{ fontSize: 50 }}
                />

                <Typography variant="h6" fontWeight="bold">
                  Alcanza tus metas
                </Typography>

                <Typography color="text.secondary">
                  Mejora tu productividad y consigue
                  tus objetivos.
                </Typography>

              </CardContent>
            </Card>
          </Grid>

        </Grid>

      </Container>

    </>
  )
}

export default Landing