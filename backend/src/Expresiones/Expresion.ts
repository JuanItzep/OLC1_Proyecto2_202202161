import { Entorno } from "../Entorno/Entorno";
import { Return } from "../Instrucciones/Control/Return";
import { Resultado } from "./Tipos";

export abstract class  Expresion{
    private linea:number;
    private columna:number;

    constructor(linea:number,columna:number){
        this.columna = columna
        this.linea = linea 
    }

    public abstract calcular(entorno:Entorno):Resultado;

    abstract getAST(anterior: string): string

    public getLinea():number{
        return this.linea
    }
    public getColumna():number{
        return this.columna
    }
}
