// Dirección de tu backend (el que arrancas con node src/app.js)
const API = 'http://localhost:8080/libros';

const $ = (selector) => document.querySelector(selector);
const lista = $('#lista');
const formulario = $('#formulario');

let libros = [];     // libros que hay ahora mismo en el servidor
let editandoId = null; // id del libro que se está editando (null = modo añadir)

/* ---------- Utilidades ---------- */

// Evita que el texto de un libro se interprete como HTML
const esc = (texto = '') =>
    String(texto ?? '').replace(/[&<>"']/g, (c) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Cada libro tiene un color de lomo propio, calculado a partir de su título
const colorLomo = (texto) => {
    let h = 0;
    for (const c of String(texto)) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `hsl(${h} 45% 38%)`;
};

// La API puede devolver una lista [...] o un objeto {clave: libro}; aceptamos las dos
const normalizar = (datos) =>
    Array.isArray(datos)
        ? datos
        : Object.entries(datos).map(([id, libro]) => ({ id, name: id.replace(/_/g, ' '), ...libro }));

let temporizador;
const avisar = (mensaje, error = false) => {
    const aviso = $('#aviso');
    aviso.textContent = mensaje;
    aviso.className = error ? 'error' : '';
    aviso.hidden = false;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => (aviso.hidden = true), 3000);
};

/* ---------- Leer (GET) ---------- */

async function cargar() {
    try {
        const respuesta = await fetch(API);
        if (!respuesta.ok) throw new Error();
        libros = normalizar(await respuesta.json());
        pintar();
    } catch {
        lista.innerHTML = `<p class="vacio">No se puede conectar con ${esc(API)}. Arranca el backend y recarga la página.</p>`;
    }
}

function pintar() {
    const texto = $('#buscador').value.trim().toLowerCase();
    const visibles = libros.filter((l) =>
        [l.name, l.autor, l.category].some((campo) => String(campo ?? '').toLowerCase().includes(texto)));

    if (visibles.length === 0) {
        lista.innerHTML = '<p class="vacio">No hay libros que mostrar. Añade uno con el formulario.</p>';
        return;
    }

    lista.innerHTML = visibles.map((l) => `
    <article class="libro">
      <div class="lomo" style="background:${colorLomo(l.name)}"></div>
      <div class="contenido">
        <h3>${esc(l.name)}</h3>
        <p class="autor">${esc(l.autor || 'Autor desconocido')}</p>
        <p class="datos">${esc(l.category || 'Sin categoría')} · ${esc(l.publication || 'Sin fecha')}</p>
        <p class="argumento">${esc(l.argument)}</p>
        <ul class="formatos">
          ${String(l.format || '').split(',').filter((f) => f.trim())
        .map((f) => `<li>${esc(f.trim())}</li>`).join('')}
        </ul>
        <div class="acciones">
          <button class="secundario" data-accion="editar" data-id="${esc(l.id)}">Editar</button>
          <button class="peligro" data-accion="borrar" data-id="${esc(l.id)}">Eliminar</button>
        </div>
      </div>
    </article>`).join('');
}

/* ---------- Crear (POST) y modificar (PUT) ---------- */

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // evita que la página se recargue
    const datos = Object.fromEntries(new FormData(formulario));

    const url = editandoId ? `${API}/${encodeURIComponent(editandoId)}` : API;
    try {
        const respuesta = await fetch(url, {
            method: editandoId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos),
        });
        const cuerpo = await respuesta.json().catch(() => null);
        if (!respuesta.ok) throw new Error(cuerpo?.error || 'No se pudo guardar el libro');

        avisar('Libro guardado');
        salirDeEdicion();
        cargar();
    } catch (error) {
        avisar(error.message, true);
    }
});

/* ---------- Editar y eliminar (DELETE) ---------- */

lista.addEventListener('click', async (evento) => {
    const boton = evento.target.closest('button[data-accion]');
    if (!boton) return;
    const libro = libros.find((l) => String(l.id) === boton.dataset.id);

    if (boton.dataset.accion === 'editar') {
        editandoId = libro.id;
        for (const campo of ['name', 'autor', 'argument', 'publication', 'category', 'format']) {
            formulario.elements[campo].value = libro[campo] ?? '';
        }
        $('#titulo-form').textContent = 'Editar libro';
        $('#guardar').textContent = 'Guardar cambios';
        $('#cancelar').hidden = false;
        formulario.elements.name.focus();
    }

    if (boton.dataset.accion === 'borrar') {
        if (!confirm(`¿Eliminar "${libro.name}"?`)) return;
        try {
            const respuesta = await fetch(`${API}/${encodeURIComponent(libro.id)}`, { method: 'DELETE' });
            if (!respuesta.ok) throw new Error('No se pudo eliminar el libro');
            avisar('Libro eliminado');
            cargar();
        } catch (error) {
            avisar(error.message, true);
        }
    }
});

function salirDeEdicion() {
    editandoId = null;
    formulario.reset();
    $('#titulo-form').textContent = 'Añadir libro';
    $('#guardar').textContent = 'Añadir libro';
    $('#cancelar').hidden = true;
}

$('#cancelar').addEventListener('click', salirDeEdicion);
$('#buscador').addEventListener('input', pintar);

cargar();