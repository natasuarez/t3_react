import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box
} from '@mui/material'

import PeopleIcon from '@mui/icons-material/People'
import TaskIcon from '@mui/icons-material/Task'
import AssessmentIcon from '@mui/icons-material/Assessment'

const AdminDashboard = () => {

  return (

    <Container sx={{ py: 5 }}>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Panel de administrador
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Bienvenido al panel de control de TaskFlow.
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <PeopleIcon color="primary" sx={{ fontSize: 45 }} />

              <Typography variant="h6">
                Usuarios registrados
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                25
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <TaskIcon color="primary" sx={{ fontSize: 45 }} />

              <Typography variant="h6">
                Tareas registradas
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                120
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <AssessmentIcon color="primary" sx={{ fontSize: 45 }} />

              <Typography variant="h6">
                Actividad de la plataforma
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                Activa
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Container>

  )

}

export default AdminDashboard