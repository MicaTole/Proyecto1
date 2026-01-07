
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export async function connectDB() {
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB conectado:', process.env.MONGO_URL.split('?')[0]);
  } catch (error) {
    console.error('Error al conectar Mongo:', error);
    process.exit(1);
  }
}
export default connectDB;
