
import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Basico } from "../Expresiones/Basico";

import { TipoDato, TipoDeclaracion } from "../Expresiones/Tipos";
import { Instruccion } from "./Instruccion";

export class Decremento extends Instruccion {

    constructor(private id: string, linea: number, columna: number) {
        super(linea, columna)
    }

    public ejecutar(entorno: Entorno) {

        const variable = entorno.obtenersimbolo(this.id)
        if (variable) {
            //verficiar si es entero o dobule 
            if (variable.tipoDato != TipoDato.ENTERO && variable.tipoDato != TipoDato.DECIMAL)
                throw new Error_("la variable a decrementar debe ser de tipo numerica",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

            //si no lo es, verificar si el valor viene en null desde la incializacion
            if (variable.TipoDeclaracion == TipoDeclaracion.CONST)
                throw new Error_("No se puede hacer decremento de variable de tipo constante",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
            let ResultadoValor = variable.getValor().valor
            if (ResultadoValor == "null") {
                const basic = new Basico("-1", variable.tipoDato, 0, 0)
                const resultado = basic.calcular(entorno)
                variable.setValor(resultado)
            } else {
                ResultadoValor = ResultadoValor - 1;
                const basic = new Basico(ResultadoValor.toString(), variable.tipoDato, 0, 0)
                const resultado = basic.calcular(entorno)
                variable.setValor(resultado)
            }

        } else {
            throw new Error_("Variable a Decrementar no existe",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        }

    }
    //ID--;
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoDECREMENTO = `n${contador.get()}`
        let nodoID = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        let nodoMENOS = `n${contador.get()}`
        let nodoMENOSMENOS = `n${contador.get()}`
        let nodoPYC = `n${contador.get()}`

        resultado += `${nodoDECREMENTO}[label=\"DECREMENTO\"];\n`
        resultado += `${nodoID}[label=\"ID\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${nodoMENOS}[label=\"-\"];\n`
        resultado += `${nodoMENOSMENOS}[label=\"-\"];\n`
        resultado += `${nodoPYC}[label=\";\"];\n`

        resultado += `${anterior}->${nodoDECREMENTO};\n`
        resultado += `${nodoDECREMENTO}->${nodoID};\n`
        resultado += `${nodoID}->${nodoIDS};\n`
        resultado += `${nodoDECREMENTO}->${nodoMENOS};\n`
        resultado += `${nodoDECREMENTO}->${nodoMENOSMENOS};\n`
        resultado += `${nodoDECREMENTO}->${nodoPYC};\n`
        return resultado;
    }
}