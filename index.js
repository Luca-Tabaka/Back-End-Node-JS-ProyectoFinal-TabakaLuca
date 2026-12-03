import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';

const app = express();

app.use(cors());
app.use(bodyParser.json()); // este es para leer el cuerpo de las solicitudes

app.get('/', (req, res) => {
  res.json({ message: 'API de Bebidas funcionando!' });
});

app.use('/api/products', productsRouter);
app.use('/auth', authRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando http://localhost:${PORT}`);
});

export default app;