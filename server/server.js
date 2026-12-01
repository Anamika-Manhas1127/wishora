import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/db.js';
import cardRoutes from './routes/cardRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '32kb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/cards', cardRoutes);
app.use((req, res) => res.status(404).json({ message: 'API route not found.' }));
app.use(errorHandler);

connectDatabase()
  .then(() => app.listen(port, () => console.log(`Wishora API listening on ${port}`)))
  .catch((error) => {
    console.error(`Unable to start Wishora API: ${error.message}`);
    process.exit(1);
  });
