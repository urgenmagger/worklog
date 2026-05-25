import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.routes';
import workTypesRoutes from './routes/workTypes.routes';
import workLogsRoutes from './routes/workLogs.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api', workTypesRoutes);
app.use('/api', workLogsRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
