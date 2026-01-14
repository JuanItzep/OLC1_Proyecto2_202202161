import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Instruccion } from "../Instruccion";

export class Continue extends Instruccion{
    constructor(line:number, column:number){
        super(line,column)
    }
    public ejecutar(entorno: Entorno) {
        return this
    }
   // continue ;
   public getAST(anterior: string): string {
    let contador = Contador.getInstancia()
    let resultado = ""

    let nodoFBreak = `n${contador.get()}`

    let nodoBreak = `n${contador.get()}`
    let nodoPYC = `n${contador.get()}`

    resultado += `${nodoFBreak}[label=\"FUNCION CONTINUE\"];\n`

    resultado += `${nodoBreak}[label=\"CONTINUE\"];\n`
    resultado += `${nodoPYC}[label=\";\"];\n`

    resultado += `${anterior}->${nodoFBreak};\n`

    resultado += `${nodoFBreak}->${nodoBreak};\n`
    resultado += `${nodoFBreak}->${nodoPYC};\n`
    return resultado;
}
}