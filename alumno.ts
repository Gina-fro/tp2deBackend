import { Persona } from "./persona";

export class Alumno extends Persona {
    carrera: string;

    constructor(
        nombre: string,
        apellido: string,
        edad: number,
        genero: string,
        fechaNacimiento: string,
        carrera: string
    ) {
        super(nombre, apellido, edad, genero, fechaNacimiento);
        this.carrera = carrera;
    }

    presentarse(): string {
        return `Hola, soy el alumno ${this.nombre} ${this.apellido} y estudio la carrera de ${this.carrera}.`;
    }
}
