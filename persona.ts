import { IPersona } from "../interfaces/Ipersona";

export class Persona implements IPersona<string> {
    nombre: string;
    apellido: string;
    edad: number;
    genero: string;
    fechaNacimiento: string;

    constructor(
        nombre: string,
        apellido: string,
        edad: number,
        genero: string,
        fechaNacimiento: string
    ) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.genero = genero;
        this.fechaNacimiento = fechaNacimiento;
    }

    mostrarInfo(): string {
        return `Nombre: ${this.nombre} 
Apellido: ${this.apellido} 
Edad: ${this.edad}
Género: ${this.genero} 
Fecha de nacimiento: ${this.fechaNacimiento}`;
    }

    presentarse(): string {
        return `Hola, soy ${this.nombre} ${this.apellido}, nací el ${this.fechaNacimiento}.`;
    }
}
