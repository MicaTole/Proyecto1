import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import passport from 'passport';
import { initializePassport } from './config/passport.js';
import sessionsRouter from './routes/sessions.js';
import usersRouter from './routes/users.js';
import { connectDB } from './utils/database/mongo.js';

const app = express();
app.use(express.json());


initializePassport();
app.use(passport.initialize());


app.use('/api/sessions', sessionsRouter);
app.use('/api/users', usersRouter);


const PORT = process.env.PORT || 3000;
(async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server en http://localhost:${PORT}`));
})();