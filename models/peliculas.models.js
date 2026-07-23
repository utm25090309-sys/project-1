import {schema, model} from 'mongoose'; //traer funciones de mongodb//

const esquema=new Schema ({
    nombrepelicula:String,
    precio:Number,
    genero:String, 
})  //estrctura de una tabala//

export const tabla_peliculas=new model //creacion//
("tabla de peliculas",esquema)
