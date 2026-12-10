import { db } from '../configuration/database.js';

const findAllLibros = async () => {
    return await db('libros').select('*');
};

const findLibro = async (id) => {
    return await db('libros').select('*').where({ id }).first();
};

const registerLibro = async (name, autor, argument, publication, category, format) => {
    return await db('libros').insert({
        name,
        autor,
        argument,
        publication,
        category,
        format

    });
};

const modifyLibro = async (id, name, autor, argument, publication, category, format) => {
    return await db('libros').where({ id }).update({
        name,
        autor,
        argument,
        publication,
        category,
        format
    });
};

const removeLibro = async (id) => {
    return await db('libros').del().where({ id });
};

export {
    findAllLibros,
    findLibro,
    registerLibro,
    modifyLibro,
    removeLibro
};