import { Persona } from "../classes/Persona";
import { Profesor } from "../classes/Profesor";
import { Alumno } from "../classes/Alumno";


const persona1 = new Persona("Fernando", "Martínez", 22, "Masculino", "20/12/1995");
const profesor1 = new Profesor("Jorge", "Gonzalez", 36, "Masculino", "15/05/1990", "Informática");
const alumno1 = new Alumno("Daniel", "López", 22, "Masculino", "10/03/2004", "Ingeniería en Sistemas");

console.log(persona1.mostrarInfo());
console.log(persona1.presentarse());

console.log(profesor1.mostrarInfo());
console.log(profesor1.presentarse());

console.log(alumno1.mostrarInfo());
console.log(alumno1.presentarse());
