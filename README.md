# Trabajo1-Entornos (Biblioteca)

Versión 1.0

# Descripción

Este repositorio contiene el desarrollo de un proyecto que incluye un frontend y un backend, junto con una base de datos para almacenar la información relacionada con la aplicación.

El objetivo del trabajo es poner en práctica los conocimientos adquiridos durante la asignatura, utilizando herramientas de desarrollo y control de versiones.

# Tecnologías utilizadas

- JavaScript – Desarrollo de funcionalidades.
- Node.js – Entorno de ejecución.
- Frontend – Interfaz de usuario.
- Backend – Lógica y gestión de datos.
- Git y GitHub – Control de versiones y trabajo con repositorios.
- SQLite – Base de datos.

# Objetivos del proyecto

- Aplicar los conocimientos de Entornos de Desarrollo.
- Trabajar con estructuras de proyectos.
- Utilizar Git y GitHub para gestionar versiones.
- Organizar el código en frontend y backend.
- Gestionar información mediante una base de datos.

# Estructura del proyecto

- Trabajo1-Entornos/
  - Frontend/                             --> Parte visual de la aplicación
    - index.html
    - style.css 
  - backend/                              --> Lógica del servidor
    - src/
      - app.js                            --> Archivo principal del servidor
      - configuration/                    --> Configuración de la base de datos
        - databse.js                      
      - contoller/                        --> Todas las operaciones que se han definido en la capa routes invocando a la capa service que será donde desarrollaremos toda la lógica
        - libros.js                        
      - route/                            --> Lista de todas las operaciones definidas en el backend y que se implementa correctamente en la capa controller
        - libros.js                       
      - service/                          --> Accede a la base de datos
        - libros.js
    - Libros.postman_collection.josn      --> Colección de request del backend
  - libros.db                             --> Base de datos
  - libros.db.bak                         --> Contenido de la base de datos por si se pierde la información original
  - package.json                          --> Dependencias y configuración
  - package-lock.json                     --> Control de versiones de dependencias
  - README.md                             --> Documentación del proyecto

# Instalación

Para la instalación entrar en el apartado code y copiar la dirección web

<img width="1298" height="658" alt="image" src="https://github.com/user-attachments/assets/af8963a4-3477-4101-bb0c-d4097901f640" />

En la terminal del software de desarrollo (WebStorm, Visual Estudio Code) entramos en la terminal y ejecutarel siguiente comando: 

- git clone https://github.com/a28177-rgb/Trabajo1-Entornos.git

# Ejecución

Una vez clonado el repositorio hay que hacer:

- npm start

Para que se inicialize el backend.

Una vez inicializado el backend nos vamos a postman y añadimos la colección de postman con el archivo:

- Libros.postman_collection.json

Una vez introducido el archivo .json ya podemos ver todas las operaciones del backend (GET, POST, PUT, DELETE)

En caso de que no reconozca la ruta "http://localhost:8080/libros" es seguramente un fallo de la base de datos "libros.db".

En ese caso hay que introducir en la terminal:

- sqlite3 libros.db

E introducir línea por línea el contenido del archivo "libros.db.bak".

Para ver el frontend simplemente abrir el archivo "index.html" desde el Sistema Operativo y abrirlo desde Google.

# Endpoints API

| Método | Ruta | Función |
| --- | --- | --- |
| GET | http://localhost:8080/libros | Muestra todos los libros registrados |
| GET | http://localhost:8080/libros/id | Muestra el libro buscado |
| POST | http://localhost:8080/libros | Añade un nuevo libro a la base de datos |
| PUT | http://localhost:8080/libros/id | Edita la información del libro introducido |
| DELETE | http://localhost:8080/libros/id | Elimina el libro buscado |


# Autores

- Ángel Egido: https://github.com/a28177-rgb
- Héctor Maín: https://github.com/a28184-arch

# Licencia

Proyecto realizado con fines educativos.
