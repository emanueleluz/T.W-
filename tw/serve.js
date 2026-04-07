require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

app.use(require('./src/routes/userRoutes'));
app.use(require('./src/routes/postRoutes'));

app.use(require('./src/middlewares/error'));

app.listen(process.env.PORT, () => console.log('Servidor rodando'));