import express, {json} from 'express';
import cors from 'cors';

const app= express();
app.use(cors());
app.use(express.json());

const libros={
    'Hansel_y_Gretel':{
        autor: "Hermanos Grimm",
        argument: "Dos hermanos que son abandonados en el bosque por sus padres debido a la pobreza y logran vencer " +
            "a una malvada bruja gracias a su ingenio.",
        publication: "20/12/1812",
        category: "Cuento popular alemán y cuento de hadas",
        format: "Físico, Ebook, Audiolibro"
    },
    'Don_Quijote_de_la_Mancha':{
        autor: "Miguel de Cervantes",
        argument: "La novela narra las aventuras de Alonso Quijano, un hidalgo pobre de La Mancha de unos cincuenta" +
            " años que, de tanto leer novelas de caballería, pierde el juicio.",
        publication: "16/01/1605",
        category: "Novela (género narrativo)",
        format: "Físico, Ebook, Audiolibro"
    },
    'Lazarillo_de_Tormes':{
        autor: "Anónimo",
        argument: "Es una novela anónima española del Siglo de Oro que narra la vida de Lázaro, un joven de origen " +
            "muy humilde que debe ingeniárselas para sobrevivir en una sociedad dura, hipócrita y hambrienta",
        publication: "1554",
        category: "Novela picaresca",
        format: "Físico, Ebook, Audiolibro"
    },
    'Romeo_y_Juileta':{
        autor: "William Shaekespeare",
        argument: "El amor prohibido entre dos jóvenes de familias rivales en Verona que termina con la muerte de " +
            "ambos y la reconciliación de sus clanes.",
        publication: "1597",
        category: "Tragedia",
        format: "Físico, Ebook, Audiolibro"
    },
    'La_Casa_de_Bernarda_Alba':{
        autor: "Federico García lorca",
        argument: "el encierro y la represión que impone Bernarda a sus cinco hijas durante un riguroso luto de ocho" +
            " años tras la muerte de su segundo esposo.",
        publication: "08/03/1945",
        category: "Drama",
        format: "Físico, Ebook"
    }
};
app.get('/libros', (req, res) =>{
    res.json(libros);
});

app.get('/libros/:libro', (req, res) =>{
    const libro= req.params.libro;
    if (libros[libro] === undefined) {

        return res.status(404).json({
            error: 'No se ha podido encontrar el libro'
        });
    }
    res.json(libros[libro]);
});


app.post('/libros', (req,res)=> {
    const name= req.body.name;
    const autor = req.body.autor;
    const argument =req.body.argument;
    const publication=req.body.publication;
    const category=req.body.category;
    const format=req.body.format;

    if (libros[name] === undefined) {

        res.status(400).json({
            message: 'Libro no registrado'
        })
    }

    if (libros[autor] === undefined) {

        res.status(400).json({
            message: 'Libro no registrado'
        })
    }

    if (libros[argument] === undefined) {

        res.status(400).json({
            message: 'Libro no registrado'
        })
    }

    if (libros[publication] === undefined) {

        res.status(400).json({
            message: 'Libro no registrado'
        })
    }

    if (libros[category] === undefined) {

        res.status(400).json({
            message: 'Libro no registrado'
        })
    }

    if (libros[format] === undefined) {

        res.status(400).json({
            message: 'Libro no registrado'
        })
    }

    libros[name] = {
        autor:autor,
        argument:argument,
        publication:publication,
        category:category,
        format:format
    };
    res.status(201).end();
})

app.delete('/libros/:libro', (req, res) =>{
    const name =req.params.libro;
    if (libros[name] == undefinied){
        res.status(404).json({
            error:'No se ha podido encontrar el libro'
        });
    }
    delete libros[name];

    res.status(204).end();
});

app.put('/libros/:libro', (req,res)=> {
    const name= req.body.name;
    const autor = req.body.autor;
    const argument =req.body.argument;
    const publication=req.body.publication;
    const category=req.body.category;
    const format=req.body.format;

    libros[name] = {
        autor:autor,
        argument:argument,
        publication:publication,
        category:category,
        format:format
    };
    res.status(200).end();
});

app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});

