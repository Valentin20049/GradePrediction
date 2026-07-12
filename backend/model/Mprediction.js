import { Schema, model } from "mongoose";

const esqueleto = new Schema(
  {
    parcial1: {
      type: Number,
      required: true
    },

    parcial2: {
      type: Number,
      required: true
    }
  },
  {
    _id: false
  }
);

const esqueletos = new Schema({

  nombre: {
    type: String,
    required: true
  },

  matricula: {
    type: String,
    required: true,
    unique: true
  },

  carrera: {
    type: String,
    required: true
  },

  materias: {

    visionPorComputadora: esqueleto,

    machineLearning: esqueleto,

    ingles: esqueleto,

    mineriaDeDatos: esqueleto,

    proyectoIntegrador: esqueleto

  },

  promedioGeneral: Number,

  media: Number,

  rango: Number,

  status: Boolean

});

export const Tabla = new model("alumno", esqueletos);