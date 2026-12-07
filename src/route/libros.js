import express from 'express';
const librosRouter = express.Router();

import { getLibros, getLibro, postLibro, putLibro, deleteLibro } from '../controller/libros.js';

librosRouter.get('/libros', getLibros);
librosRouter.get('/libros/:id', getLibro);
librosRouter.post('/libros', postLibro);
librosRouter.put('/libros/:id', putLibro);
librosRouter.delete('/libros/:id', deleteLibro);

export {
    librosRouter
};