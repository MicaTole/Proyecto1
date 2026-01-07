import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import dotenv from 'dotenv';
import User from '../models/User.js';
import bcrypt from 'bcrypt';

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'secret_jwt';

export function initializePassport() {
  passport.use('local', new LocalStrategy(
    { usernameField: 'email', passwordField: 'password', session: false },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: 'Usuario no encontrado' });
        const valid = bcrypt.compareSync(password, user.password);
        if (!valid) return done(null, false, { message: 'Contraseña inválida' });
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  ));

  const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET
  };

  passport.use('jwt', new JwtStrategy(opts, async (payload, done) => {
    try {
      const user = await User.findById(payload.sub).select('-password');
      if (!user) return done(null, false);
      return done(null, user);
    } catch (err) {
      return done(err, false);
    }
  }));
}

export { JWT_SECRET };
export default passport;