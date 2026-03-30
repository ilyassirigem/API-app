import dotenv from 'dotenv';
import express from 'express';
import userRoutes from './routes/user.routes';
import teacherRoutes from './routes/teacher.routes';
import classRoutes from './routes/class.routes';
import weatherRoutes from './routes/weather.routes';
import houseRoutes from './routes/house.routes';

dotenv.config();

const app = express();
const port = Number(process.env.BACKEND_PORT ?? 5000);

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello from TypeScript!');
});

app.use('/api', userRoutes);
app.use('/api', teacherRoutes);
app.use('/api', classRoutes);
app.use('/api', weatherRoutes);
app.use('/api', houseRoutes);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
