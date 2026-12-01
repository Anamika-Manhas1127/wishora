import app from '../server/app.js';
import { connectDatabase } from '../server/config/db.js';

let connection;

export default async function handler(req, res) {
  if (req.method === 'GET' && req.url?.split('?')[0] === '/api/health') {
    return app(req, res);
  }

  if (!connection) {
    connection = connectDatabase().catch((error) => {
      connection = undefined;
      throw error;
    });
  }

  try {
    await connection;
    return app(req, res);
  } catch (error) {
    console.error(`Wishora API database connection failed: ${error.message}`);
    return res.status(503).json({ message: 'The card service is temporarily unavailable. Check the database configuration and try again.' });
  }
}
