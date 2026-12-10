import { findAllLibros, findLibro, registerLibro, modifyLibro, removeLibro } from '../service/libros.js';

const getLibros = async (req, res) => {
    const data = await findAllLibros();
    return res.status(200).json(data);
};

const getLibro = async (req, res) => {
    const data = await findLibro(req.params.id);

    if (!data) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el libro'
        });
    }

    return res.status(200).json(data);
};

const postLibro = async (req, res) => {
    const { name, autor, argument, publication, category, format, valoration } = req.body;

    if (!name) {
        return res.status(400).json({
            error: 'El título (name) es un campo obligatorio'
        });
    }

    if (!autor) {
        return res.status(400).json({
            error: 'El autor es un campo obligatorio'
        });
    }

    if (!argument) {
        return res.status(400).json({
            error: 'El argumento es un campo obligatorio'
        });
    }

    if (!publication) {
        return res.status(400).json({
            error: 'La fecha de publicacion es un campo obligatorio'
        });
    }

    if (!category) {
        return res.status(400).json({
            error: 'La categoría es un campo obligatorio'
        });
    }

    if (!format) {
        return res.status(400).json({
            error: 'El formato es un campo obligatorio'
        });
    }

    const result = await registerLibro(name, autor, argument, publication, category, format, valoration);

    return res.status(201).json({
        id: result[0],
        name,
        autor,
        argument,
        publication,
        category,
        format,
        valoration
    });
};

const putLibro = async (req, res) => {
    const { name, autor, argument, publication, category, format, valoration } = req.body;
    const id = req.params.id;

    const libro = await findLibro(id);
    if (!libro) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el libro'
        });
    }

    await modifyLibro(id, name, autor, argument, publication, category, format, valoration);

    return res.status(200).json({
        id,
        name,
        autor,
        argument,
        publication,
        category,
        format,
        valoration
    });
};

const deleteLibro = async (req, res) => {
    const id = req.params.id;

    const libro = await findLibro(id);
    if (!libro) {
        return res.status(404).json({
            error: 'No se ha podido encontrar el libro'
        });
    }

    await removeLibro(id);
    return res.status(204).end();
};

export {
    getLibros,
    getLibro,
    postLibro,
    putLibro,
    deleteLibro
};