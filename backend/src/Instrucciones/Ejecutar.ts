import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Llamada } from "./Funciones/Llamada";
import { Instruccion } from "./Instruccion";

export class Ejecutar extends Instruccion{
    constructor(private llamada:Llamada,linea:number,column:number){
        super(linea,column)
    }
    public ejecutar(entorno: Entorno) {
        this.llamada.ejecutar(entorno)
    }

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFEjecutar = `n${contador.get()}`
        let nodoEjecutar = `n${contador.get()}`
        let nodollamada = `n${contador.get()}`

        resultado += `${nodoFEjecutar}[label=\"FUNCION EJECUTAR\"];\n`
        resultado += `${nodoEjecutar}[label=\"EJECUTAR\"];\n`
        resultado += `${nodollamada}[label=\"LLAMADA\"];\n`

        resultado += `${anterior}->${nodoFEjecutar};\n`
        resultado += `${nodoFEjecutar}->${nodoEjecutar};\n`
        resultado += `${nodoFEjecutar}->${nodollamada};\n`
        resultado+= this.llamada.getAST(nodollamada)

        return resultado;
    }
}
