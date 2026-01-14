import { Entorno } from "../Entorno/Entorno";


export abstract class  Instruccion{
    public linea:number;
    public columna:number;

    constructor(linea:number,columna:number){
        this.columna = columna
        this.linea = linea 
    }

    public abstract ejecutar(entorno:Entorno): any|null;
    abstract getAST(anterior: string): string

    public getLinea():number{
        return this.linea
    }
    public getColumna():number{
        return this.columna
    }
}
