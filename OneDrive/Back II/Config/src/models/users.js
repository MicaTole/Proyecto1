import express from 'express';
import User from './users.js';
import bcrypt from 'bcrypt';

const router = express.Router();
const SALT_ROUNDS = 10;

// Crear usuario
router.post('/', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role, cart } = req.body;
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: 'Email ya registrado' });

    const user = new User({ first_name, last_name, email, age, password, role, cart });
    await user.save();
    const u = user.toObject();
    delete u.password;
    res.status(201).json(u);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar usuarios (sin password)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const update = { ...req.body };
    if (update.password) update.password = bcrypt.hashSync(update.password, SALT_ROUNDS);
    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select('-password');
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ deleted: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;