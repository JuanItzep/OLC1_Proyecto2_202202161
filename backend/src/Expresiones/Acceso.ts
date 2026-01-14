import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { TipoSimbolo } from "../Entorno/Simbolo";
import { Error_, TipoError } from "../Errores/Error_";
import { Expresion } from "./Expresion";
import { Resultado } from "./Tipos";

export class Acceso extends Expresion{
    constructor(private id:string, linea:number,columna:number){
        super(linea,columna)
    }
    public calcular(entorno:Entorno): Resultado {
        const variable = entorno.obtenersimbolo(this.id)
        if (variable){
            if (variable.tipoSimbolo!=TipoSimbolo.VARIABLE)
                throw new Error_("No se puede acceder a un simbolo que no sea variable",this.getLinea(),this.getColumna(),TipoError.SEMANTICO)
            return {valor:variable.getValor().valor,tipoDato:variable.tipoDato}
        }
        throw new Error_("La variable no existe",this.getLinea(),this.getColumna(),TipoError.SEMANTICO)    
    }
    //ID
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""
        let nodoID = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        resultado += `${nodoID}[label=\"ID\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${anterior}->${nodoID};\n`
        resultado += `${nodoID}->${nodoIDS};\n`
        return resultado;
    }
}
