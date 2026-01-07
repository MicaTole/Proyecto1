import express from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/passport.js';

const router = express.Router();

router.post('/login', (req, res, next) => {
  passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ error: info?.message || 'No autorizado' });

    const payload = { sub: user._id.toString(), role: user.role, email: user.email };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    const userObj = user.toObject ? user.toObject() : user;
    delete userObj.password;

    return res.json({ token, user: userObj });
  })(req, res, next);
});

router.get('/current',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    if (!req.user) return res.status(401).json({ error: 'Token inválido o expirado' });
    res.json({ user: req.user });
  }
);

export default router;