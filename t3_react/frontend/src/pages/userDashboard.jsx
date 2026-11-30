import { useState, useMemo } from 'react'
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  IconButton,
  Checkbox,
  Chip,
  Stack,
  LinearProgress,
  Paper,
  Fade,
  Tooltip
} from '@mui/material'

const initialTasks = [
  {
    id: 1,
    title: 'Configurar entorno y base de datos',
    description: 'Verificar tablas y credenciales en Neon',
    completed: true,
  },
  {
    id: 2,
    title: 'Diseñar flujo de tareas diarias',
    description: 'Priorizar pendientes de mayor impacto',
    completed: false,
  },
]

const UserDashboard = ({ user }) => {
  const [tasks, setTasks] = useState(initialTasks)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState('todas')

  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const pending = total - completed
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0
    return { total, completed, pending, progress }
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'pendientes') return tasks.filter((t) => !t.completed)
    if (filter === 'completadas') return tasks.filter((t) => t.completed)
    return tasks
  }, [tasks, filter])

  const handleAddTask = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    }

    setTasks((prev) => [newTask, ...prev])
    setTitle('')
    setDescription('')
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <Box sx={{ minHeight: '90vh', pb: 6 }}>
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(120deg, #E6FFFA 0%, #EFF6FF 55%, #FFF7ED 100%)',
          borderBottom: '1px solid #E2E8F0',
          py: 4,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'center' }}
            spacing={2}
          >
            <Box>
              <Chip
                label="Espacio de trabajo activo"
                color="primary"
                variant="outlined"
                sx={{ mb: 1, fontWeight: 600, bgcolor: 'rgba(255,255,255,0.8)' }}
              />
              <Typography variant="h4" color="text.primary">
                ¡Hola, {user?.name || 'Usuario'}!
              </Typography>
              <Typography color="text.secondary">
                Crea tareas, organiza tu día y lleva el pulso de tu avance.
              </Typography>
            </Box>

            <Box sx={{ minWidth: { xs: '100%', md: 280 } }}>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  Progreso general
                </Typography>
                <Typography variant="body2" fontWeight={700} color="primary.dark">
                  {stats.progress}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={stats.progress}
                sx={{
                  height: 10,
                  borderRadius: 999,
                  bgcolor: '#CBD5E1',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #0D9488, #EA580C)',
                  },
                }}
              />
            </Box>
          </Stack>
        </Container>
      </Paper>

      <Container maxWidth="lg">
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  TAREAS TOTALES
                </Typography>
                <Typography variant="h4" sx={{ mt: 0.5 }} color="text.primary">
                  {stats.total}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card sx={{ borderLeft: '4px solid #EA580C' }}>
              <CardContent>
                <Typography variant="body2" color="secondary.dark" fontWeight={600}>
                  PENDIENTES
                </Typography>
                <Typography variant="h4" sx={{ mt: 0.5 }} color="secondary.main">
                  {stats.pending}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card sx={{ borderLeft: '4px solid #0D9488' }}>
              <CardContent>
                <Typography variant="body2" color="primary.dark" fontWeight={600}>
                  COMPLETADAS
                </Typography>
                <Typography variant="h4" sx={{ mt: 0.5 }} color="primary.main">
                  {stats.completed}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card sx={{ position: 'sticky', top: 24 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Nueva tarea
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                  Agrega algo concreto que quieras resolver hoy.
                </Typography>

                <Box component="form" onSubmit={handleAddTask}>
                  <TextField
                    fullWidth
                    label="Título de la tarea"
                    placeholder="Ej. Revisar reporte semanal"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    sx={{ mb: 2 }}
                  />

                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Descripción (opcional)"
                    placeholder="Detalles o pasos clave..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    sx={{ mb: 2.5 }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    size="large"
                    sx={{ py: 1.3 }}
                  >
                    + Agregar tarea
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={8}>
            <Card sx={{ p: 3 }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
                sx={{ mb: 3 }}
              >
                <Typography variant="h6">Mis tareas</Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {[
                    { key: 'todas', label: 'Todas' },
                    { key: 'pendientes', label: 'Pendientes' },
                    { key: 'completadas', label: 'Completadas' },
                  ].map((item) => (
                    <Chip
                      key={item.key}
                      label={item.label}
                      clickable
                      color={filter === item.key ? 'primary' : 'default'}
                      variant={filter === item.key ? 'filled' : 'outlined'}
                      onClick={() => setFilter(item.key)}
                      sx={{ fontWeight: 600 }}
                    />
                  ))}
                </Stack>
              </Stack>

              {filteredTasks.length === 0 ? (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 6,
                    px: 2,
                    bgcolor: '#F8FAFC',
                    borderRadius: 3,
                    border: '1px dashed #CBD5E1',
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={600} color="text.secondary">
                    No hay tareas en este filtro
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Crea una tarea nueva en el panel izquierdo o cambia de filtro.
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={1.5}>
                  {filteredTasks.map((task) => (
                    <Fade in key={task.id}>
                      <Paper
                        variant="outlined"
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: 1.5,
                          bgcolor: task.completed ? '#F8FAFC' : '#FFFFFF',
                          borderColor: task.completed ? '#CCFBF1' : '#E2E8F0',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            borderColor: '#0D9488',
                          },
                        }}
                      >
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                          <Checkbox
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                            color="primary"
                            sx={{ mt: -0.5 }}
                          />
                          <Box>
                            <Typography
                              variant="subtitle1"
                              fontWeight={600}
                              sx={{
                                textDecoration: task.completed ? 'line-through' : 'none',
                                color: task.completed ? 'text.secondary' : 'text.primary',
                              }}
                            >
                              {task.title}
                            </Typography>
                            {task.description && (
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.3 }}
                              >
                                {task.description}
                              </Typography>
                            )}
                          </Box>
                        </Stack>

                        <Tooltip title="Eliminar tarea">
                          <IconButton
                            size="small"
                            onClick={() => deleteTask(task.id)}
                            sx={{
                              color: '#94A3B8',
                              fontWeight: 700,
                              '&:hover': { color: '#EA580C', bgcolor: '#FFF7ED' },
                            }}
                          >
                            ✕
                          </IconButton>
                        </Tooltip>
                      </Paper>
                    </Fade>
                  ))}
                </Stack>
              )}
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default UserDashboard