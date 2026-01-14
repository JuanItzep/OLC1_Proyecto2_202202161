import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";

import { Expresion } from "../../Expresiones/Expresion";
import { Instruccion } from "../Instruccion";

export class Argumento extends Instruccion{
    public entornoLlamada:Entorno|null;
    constructor(public id:string, private expresion: Expresion){
        super(0,0);
        this.entornoLlamada = null
    }
    public ejecutar(entorno: Entorno) {
        const variable = this.entornoLlamada!.obtenersimbolo(this.id);
        if (variable== undefined) 
            throw new Error("La variable no existe")
        const exp = this.expresion.calcular(entorno);
        
        if (variable.tipoDato!=exp.tipoDato)
            throw new Error("La asignacion no es del mismo tipo de dato")
        variable.setValor(exp);
    }
    
    public setEntorno(v : Entorno) {
        this.entornoLlamada = v;
    }
    // <ID> = <EXPRESION>

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoArgumento= `n${contador.get()}`
        let nodoID = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        let nodoIgual = `n${contador.get()}`
        let nodoexpresion = `n${contador.get()}`

        resultado += `${nodoArgumento}[label=\"ARGUMENTO\"];\n`
        resultado += `${nodoID}[label=\"ID\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${nodoIgual}[label=\"=\"];\n`
        resultado += `${nodoexpresion}[label=\"EXPRESION\"];\n`
        
        resultado += `${anterior}->${nodoArgumento};\n`
        resultado += `${nodoArgumento}->${nodoID};\n`
        resultado += `${nodoID}->${nodoIDS};\n`
        resultado += `${nodoArgumento}->${nodoIgual};\n`
        resultado += `${nodoArgumento}->${nodoexpresion};\n`
        resultado += this.expresion.getAST(nodoexpresion)
        
        return resultado;
    }
}
