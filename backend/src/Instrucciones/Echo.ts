import { echo } from "../AST/AST";
import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";

import { Expresion } from "../Expresiones/Expresion";
import { Instruccion } from "./Instruccion";

export class Echo extends Instruccion{

    constructor(private exp:Expresion,linea:number,columna:number){
        super(linea,columna)
    }

     public ejecutar(entorno:Entorno) {
        
        const exp1 = this.exp.calcular(entorno);
        try{
            echo(exp1.valor)
        } catch(error){
            throw new Error_("consola sobresaturada",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        }
        
     }
//echo <EXPRESION> ;
     public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFEcho = `n${contador.get()}`
        let nodoEcho = `n${contador.get()}`
        let nodoexpresion = `n${contador.get()}`
        let nodoPYC = `n${contador.get()}`

        resultado += `${nodoFEcho}[label=\"FUNCION ECHO \"];\n`
        resultado += `${nodoEcho}[label=\"ECHO \"];\n`
        resultado += `${nodoexpresion}[label=\"EXPRESION\"];\n`
        resultado += `${nodoPYC}[label=\";\"];\n`

        resultado += `${anterior}->${nodoFEcho};\n`
        resultado += `${nodoFEcho}->${nodoEcho};\n`
        resultado += `${nodoFEcho}->${nodoexpresion};\n`
        resultado += `${nodoFEcho}->${nodoPYC};\n`

        resultado+= this.exp.getAST(nodoexpresion)

        return resultado;
     }
}
