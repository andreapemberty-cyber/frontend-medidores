import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, TextField, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper,
  Alert, CircularProgress, IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

interface Recuperacion {
  id: number;
  id_interno: string;
  gestiona: string;
  accion_bia_confirmada: string;
  usuario: string;
}

const API = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const NotificationsPage: React.FC = () => {
  const [recuperaciones, setRecuperaciones] = useState<Recuperacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    id_interno: '',
    gestiona: '',
    accion_bia_confirmada: '',
    usuario: ''
  });

  const cargar = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/recuperaciones`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setRecuperaciones(data);
    } catch {
      setError('No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const crear = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetch(`${API}/recuperaciones`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error();
      setSuccess('Recuperación creada exitosamente.');
      setForm({ id_interno: '', gestiona: '', accion_bia_confirmada: '', usuario: '' });
      cargar();
    } catch {
      setError('Error al crear la recuperación.');
    }
  };

  const eliminar = async (id: number) => {
    if (!window.confirm('¿Eliminar esta recuperación?')) return;
    await fetch(`${API}/recuperaciones/${id}`, { method: 'DELETE' });
    cargar();
  };

  return (
    <Box sx={{ p: 3, backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="#1a1a2e">
          Recuperación de Medidores
        </Typography>
        <Typography variant="body2" color="text.secondary">BIA — Panel de gestión</Typography>
      </Box>

      <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Nueva Recuperación</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        <Box component="form" onSubmit={crear} sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          <TextField label="ID Interno" value={form.id_interno} onChange={e => setForm({...form, id_interno: e.target.value})} required size="small" />
          <TextField label="Gestiona" value={form.gestiona} onChange={e => setForm({...form, gestiona: e.target.value})} required size="small" />
          <TextField label="Acción BIA Confirmada" value={form.accion_bia_confirmada} onChange={e => setForm({...form, accion_bia_confirmada: e.target.value})} required size="small" />
          <TextField label="Usuario" value={form.usuario} onChange={e => setForm({...form, usuario: e.target.value})} required size="small" />
          <Box sx={{ gridColumn: 'span 2' }}>
            <Button type="submit" variant="contained" fullWidth sx={{ backgroundColor: '#1a1a2e' }}>
              Agregar Recuperación
            </Button>
          </Box>
        </Box>
      </Paper>

      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recuperaciones Registradas</Typography>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#1a1a2e' }}>
                  <TableCell sx={{ color: 'white' }}>ID</TableCell>
                  <TableCell sx={{ color: 'white' }}>ID Interno</TableCell>
                  <TableCell sx={{ color: 'white' }}>Gestiona</TableCell>
                  <TableCell sx={{ color: 'white' }}>Acción BIA</TableCell>
                  <TableCell sx={{ color: 'white' }}>Usuario</TableCell>
                  <TableCell sx={{ color: 'white' }}>Acción</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recuperaciones.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">No hay recuperaciones registradas.</TableCell>
                  </TableRow>
                ) : (
                  recuperaciones.map(r => (
                    <TableRow key={r.id} hover>
                      <TableCell>{r.id}</TableCell>
                      <TableCell>{r.id_interno}</TableCell>
                      <TableCell>{r.gestiona}</TableCell>
                      <TableCell>{r.accion_bia_confirmada}</TableCell>
                      <TableCell>{r.usuario}</TableCell>
                      <TableCell>
                        <IconButton size="small" color="error" onClick={() => eliminar(r.id)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
};

export default NotificationsPage;