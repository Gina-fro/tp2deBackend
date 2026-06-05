import { Persona } from "./persona";

export class Profesor extends Persona {
    materia: string;

    constructor(
        nombre: string,
        apellido: string,
        edad: number,
        genero: string,
        fechaNacimiento: string,
        materia: string
    ) {
        super(nombre, apellido, edad, genero, fechaNacimiento);
        this.materia = materia;
    }

    presentarse(): string {
        return `Buen día, soy el profesor ${this.nombre} ${this.apellido} y dicto la materia ${this.materia}.`;
    }
}
