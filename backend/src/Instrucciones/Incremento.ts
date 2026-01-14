
import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Basico } from "../Expresiones/Basico";

import { TipoDato, TipoDeclaracion } from "../Expresiones/Tipos";
import { Instruccion } from "./Instruccion";

export class Incremento extends Instruccion{

    constructor(private id:string,linea:number,columna:number){
        super(linea,columna)
    }

     public ejecutar(entorno:Entorno) {
        
        const variable=entorno.obtenersimbolo(this.id)
        if (variable){
            //verficiar si es entero o dobule 
            if(variable.tipoDato!=TipoDato.ENTERO&&variable.tipoDato!=TipoDato.DECIMAL)
                throw new Error_("la variable a incrementar debe ser de tipo numerica",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

            //si no lo es, verificar si el valor viene en null desde la incializacion
            //verificar si es constante
            if(variable.TipoDeclaracion==TipoDeclaracion.CONST)
                throw new Error_("No se puede hacer incremento de variable de tipo constante",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
            let ResultadoValor = variable.getValor().valor
            if(ResultadoValor=="null"){
                const basic= new Basico("1",variable.tipoDato,0,0)
                const resultado = basic.calcular(entorno)
                variable.setValor(resultado)
            } else{
                ResultadoValor=ResultadoValor+1;
                const basic= new Basico(ResultadoValor.toString(),variable.tipoDato,0,0)
                const resultado = basic.calcular(entorno)
                variable.setValor(resultado)
            }
            
        } else{
            throw new Error_("Variable a Incrementar no existe",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        }
            
     }

     public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoINCREMENTO = `n${contador.get()}`
        let nodoID = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        let nodoMAS = `n${contador.get()}`
        let nodoMASMAS = `n${contador.get()}`
        let nodoPYC = `n${contador.get()}`

        resultado += `${nodoINCREMENTO}[label=\"INCREMENTO\"];\n`
        resultado += `${nodoID}[label=\"ID\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${nodoMAS}[label=\"+\"];\n`
        resultado += `${nodoMASMAS}[label=\"+\"];\n`
        resultado += `${nodoPYC}[label=\";\"];\n`

        resultado += `${anterior}->${nodoINCREMENTO};\n`
        resultado += `${nodoINCREMENTO}->${nodoID};\n`
        resultado += `${nodoID}->${nodoIDS};\n`
        resultado += `${nodoINCREMENTO}->${nodoMAS};\n`
        resultado += `${nodoINCREMENTO}->${nodoMASMAS};\n`
        resultado += `${nodoINCREMENTO}->${nodoPYC};\n`
        return resultado;
     }
}