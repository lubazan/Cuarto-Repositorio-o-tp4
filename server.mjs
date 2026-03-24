import express from 'express';
import { 
  obtenerSuperheroePorIdController, 
  buscarSuperheroesPorAtributoController, 
  obtenerSuperheroesMayoresDe30Controller,
  verSuperheroesController
} from './proyect-root/controllers/superheroesController.mjs';

const app = express();
const PORT = 3005;

app.get('/', (req, res) => {
    console.log('Route / hit');
    res.send({ 
        message: 'Bienvenido a la API de Superhéroes', 
        endpoints: [
            '/superheroes',
            '/superheroes/id/:id', 
            '/superheroes/atributo/:atributo/:valor', 
            '/superheroes/edad/mayorA30'
        ] 
    });
});

app.get('/superheroes/id/:id', obtenerSuperheroePorIdController);

app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoController);

app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controller);

app.get('/superheroes', verSuperheroesController);

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});