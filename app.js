import mongoose from "mongoose"; //esta libreria permite conectarse a la base de datos de mongoDB
import dotenv from "dotenv"; //esta libreria permite leer las variables de entorno que se encuentran en el archivo .env
import express from "express";//esta libreria permite crear un servidor web y manejar las rutas de la aplicacion
import cors from "cors";//esta libreria da soporte para que el servidor pueda recibir peticiones desde otros dominios
import { test } from "./backend/controller/Cprediction.js";// Importa la función test del controlador

dotenv.config();//esta funcion permite leer las variables de entorno que se encuentran en el archivo .env

mongoose.connect(process.env.url_bd)//esta funcion permite conectarse a la base de datos de mongoDB, recibe como parametro la url de la base de datos que se encuentra en el archivo .env
.then(() => console.log("funcionando correctamente"))//esta funcion se ejecuta cuando la conexion a la base de datos es exitosa
.catch((error) => console.log("hay un error en la conexion a la base de datos"));//esta funcion se ejecuta cuando hay un error en la conexion a la base de datos

const app = express();// Crea el servidor de Express
app.use(cors());//esta funcion permite que el servidor pueda recibir peticiones desde otros dominios
app.listen(4000, () => console.log("esta funcionando correctamente en el puerto 4000"))//el servidor web escucha en el puerto 4000 y cuando esta funcionando correctamente se ejecuta la funcion que imprime en consola "esta funcionando correctamente en el puerto 4000"
test();//esta funcion permite llamar al controller de alumnos


