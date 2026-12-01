import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import app from './app.js';

const port = process.env.PORT || 5000;

connectDatabase()
  .then(() => app.listen(port, () => console.log(`Wishora API listening on ${port}`)))
  .catch((error) => {
    console.error(`Unable to start Wishora API: ${error.message}`);
    process.exit(1);
  });
