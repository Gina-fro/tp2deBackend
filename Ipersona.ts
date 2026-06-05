export interface IPersona<T> {
    nombre: string;
    apellido: string;
    edad: number;
    genero: string;
    fechaNacimiento: T;

    presentarse(): string;
}
