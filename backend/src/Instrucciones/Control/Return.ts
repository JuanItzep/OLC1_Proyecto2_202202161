import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Expresion } from "../../Expresiones/Expresion";
import { Resultado, TipoDato } from "../../Expresiones/Tipos";
import { Instruccion } from "../Instruccion";

export class Return extends Instruccion {
    public  valor:any
    constructor(public exp: Expresion,linea:number,columna:number){
        super(linea,columna)
    }
    public ejecutar(entorno: Entorno) {
        this.valor = this.exp.calcular(entorno)
        return this
    }

//     return ;
// return <EXPRESION> ;


    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFReturn = `n${contador.get()}`
        let nodoReturn = `n${contador.get()}`
        let nodoexpresion = `n${contador.get()}`
        let nodoPYC = `n${contador.get()}`


        resultado += `${nodoFReturn}[label=\"FUNCION RETURN\"];\n`

        resultado += `${nodoReturn}[label=\"RETURN\"];\n`
        resultado += `${nodoPYC}[label=\";\"];\n`

        resultado += `${anterior}->${nodoFReturn};\n`

        resultado += `${nodoFReturn}->${nodoReturn};\n`
        if(this.valor.tipoDato!=TipoDato.NULO){
            resultado += `${nodoexpresion}[label=\"EXPRESION\"];\n`
            resultado += `${nodoFReturn}->${nodoexpresion};\n`
            resultado+= this.exp.getAST(nodoexpresion)
        }
        resultado += `${nodoFReturn}->${nodoPYC};\n`
        return resultado;
    }
}
