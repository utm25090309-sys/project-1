import { tabla_peliculas } from '../models/peliculas.model.js' // importar tabla de peliculas

// Insert multiple records
tabla_peliculas.bulkCreate([
    {
        nombrepelicula: 'scary movie',
        precio: 100,
        genero: 'comedia'
    },
    {
        nombrepelicula: 'la gran pelea',
        precio: 200,
        genero: 'accion'
    }
])
    .then(() => console.log('Peliculas insertadas'))
    .catch(err => console.error(err))
