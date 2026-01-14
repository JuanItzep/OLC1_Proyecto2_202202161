import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Return } from "../Instrucciones/Control/Return";
import { Llamada } from "../Instrucciones/Funciones/Llamada";
import { Expresion } from "./Expresion";
import { Resultado } from "./Tipos";


export class llamada extends Expresion{

    constructor(private funcion:Llamada, linea:number, columna:number){
        super(linea,columna)
    }
    
    public calcular(entorno: Entorno): Resultado {
  
            const resultado =this.funcion.ejecutar(entorno)

            if (resultado)return  resultado
            throw new Error_("No se puede pasar un metodo como funcion en una expresion",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

    }


    public getAST(anterior: string): string {

        return this.funcion.getAST(anterior)
    }
}