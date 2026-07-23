//lamando librerias al proyecto
import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express(); //creando un servidor local

app.get("/utma", (req, res) =>{
    res.send("hola este es mi primer ventana")
});

app.get("/utma2", (req, res) =>{
    res.send("hola este es mi segunda ventana")
});

app.listen(4000, () => {
    console.log("se escucha el servidor")
});
