import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Expresion } from "../Expresiones/Expresion";
import { Instruccion } from "./Instruccion";

export class AsignacionVariable extends Instruccion{
    constructor(private id:string, private exp:Expresion,linea:number,columna:number){
        super(linea,columna)
    }
    public ejecutar(entorno:Entorno) {     
        const exp1 = this.exp.calcular(entorno);
        entorno.actualizarsimbolo(this.id,exp1)
     }

    // ID IGUAL expresion 
     public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoAsignacion = `n${contador.get()}`
        let nodoID = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        let nodoIgual = `n${contador.get()}`
        let nodoexpresion = `n${contador.get()}`


        resultado += `${nodoAsignacion}[label=\"ASIGNACION\"];\n`
        resultado += `${nodoID}[label=\"ID\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${nodoIgual}[label=\"EXPRESION\"];\n`
        resultado += `${nodoexpresion}[label=\"EXPRESION\"];\n`
        
        resultado += `${anterior}->${nodoAsignacion};\n`
        resultado += `${nodoAsignacion}->${nodoID};\n`
        resultado += `${nodoID}->${nodoIDS};\n`
        resultado += `${nodoAsignacion}->${nodoIgual};\n`
        resultado += `${nodoAsignacion}->${nodoexpresion};\n`

        resultado+= this.exp.getAST(nodoexpresion)
        return resultado;
     }
}