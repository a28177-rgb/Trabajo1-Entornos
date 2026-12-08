import express from 'express';
import cors from 'cors';
import {librosRouter} from "./route/libros.js";
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(__dirname, '../../frontend')));
app.use(cors());
app.use(express.json());

app.use('/', librosRouter);

app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});