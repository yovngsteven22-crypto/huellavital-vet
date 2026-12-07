const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/servicios', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM servicios');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    res.status(500).json({ error: 'Error al obtener los servicios' });
  }
});

app.get('/api/citas', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
         c.id,
         c.codigo_reserva,
         m.nombre AS mascota_nombre,
         m.especie AS mascota_especie,
         p.nombre_completo AS propietario_nombre,
         p.telefono AS propietario_telefono,
         s.nombre AS servicio_nombre,
         c.fecha,
         c.hora,
         c.estado
       FROM citas c
       JOIN mascotas m ON c.mascota_id = m.id
       JOIN propietarios p ON m.propietario_id = p.id
       JOIN servicios s ON c.servicio_id = s.id
       ORDER BY c.fecha DESC, c.hora DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener citas:', error);
    res.status(500).json({ error: 'Error al obtener las citas' });
  }
});

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `HV-${code}`;
}

app.post('/api/citas', async (req, res) => {
  const { propietario, telefono, email, mascota, especie, servicio_id, fecha, hora } = req.body;

  if (!propietario || !telefono || !mascota || !especie || !servicio_id || !fecha || !hora) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [propResult] = await conn.query(
      'INSERT INTO propietarios (nombre_completo, telefono, email) VALUES (?, ?, ?)',
      [propietario, telefono, email || null]
    );
    const propietarioId = propResult.insertId;

    const [petResult] = await conn.query(
      'INSERT INTO mascotas (nombre, especie, propietario_id) VALUES (?, ?, ?)',
      [mascota, especie, propietarioId]
    );
    const mascotaId = petResult.insertId;

    let codigo = generateCode();
    let exists = true;
    while (exists) {
      const [check] = await conn.query(
        'SELECT id FROM citas WHERE codigo_reserva = ?',
        [codigo]
      );
      if (check.length === 0) {
        exists = false;
      } else {
        codigo = generateCode();
      }
    }

    const servicioIdNum = Number(servicio_id) || 1;
    const [citaResult] = await conn.query(
      `INSERT INTO citas (codigo_reserva, mascota_id, servicio_id, fecha, hora, estado)
       VALUES (?, ?, ?, ?, ?, 'Confirmada')`,
      [codigo, mascotaId, servicioIdNum, fecha, hora]
    );
    const citaId = citaResult.insertId;

    await conn.commit();

    const [rows] = await conn.query(
      `SELECT
         c.id,
         c.codigo_reserva,
         m.nombre AS mascota_nombre,
         m.especie AS mascota_especie,
         p.nombre_completo AS propietario_nombre,
         p.telefono AS propietario_telefono,
         p.email AS propietario_email,
         s.id AS servicio_id,
         s.nombre AS servicio_nombre,
         c.fecha,
         c.hora,
         c.estado
       FROM citas c
       JOIN mascotas m ON c.mascota_id = m.id
       JOIN propietarios p ON m.propietario_id = p.id
       JOIN servicios s ON c.servicio_id = s.id
       WHERE c.id = ?`,
      [citaId]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    await conn.rollback();
    console.error('Error al crear cita:', error);
    res.status(500).json({ error: 'Error al crear la cita' });
  } finally {
    conn.release();
  }
});

app.patch('/api/citas/:id/cancelar', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query(
      "UPDATE citas SET estado = 'Cancelada' WHERE id = ?",
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Cita no encontrada' });
    }
    res.json({ message: 'Cita cancelada correctamente' });
  } catch (error) {
    console.error('Error al cancelar cita:', error);
    res.status(500).json({ error: 'Error al cancelar la cita' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor HuellaVital Vet escuchando en el puerto ${PORT}`);
});