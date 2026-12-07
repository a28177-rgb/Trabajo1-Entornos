import express from 'express';
import cors from 'cors';
import {librosRouter} from "./route/libros.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use('/', librosRouter);

app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});