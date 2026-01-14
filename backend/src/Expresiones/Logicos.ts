
import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Return } from "../Instrucciones/Control/Return";
import { Expresion } from "./Expresion";
import { Resultado, TipoDato } from "./Tipos";

export class Logico extends Expresion{

    constructor(private exp1:Expresion,private exp2:Expresion, private operador:OperadorLogico, linea:number, columna:number){
        super(linea,columna)
    }

    public calcular(entorno:Entorno): Resultado {
        const exp1 = this.exp1.calcular(entorno)        
        const exp2 = this.exp2.calcular(entorno)          
        if (exp1.tipoDato!=TipoDato.BOOLEANO || exp2.tipoDato!=TipoDato.BOOLEANO)
            throw new Error_(`Operacion logica: no se puede realizar ${exp1.valor} ${this.operador} ${exp2.valor}`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        if (this.operador==OperadorLogico.AND)
            return {valor:exp1.valor&&exp2.valor,tipoDato:TipoDato.BOOLEANO}
        if(this.operador==OperadorLogico.OR)
            return {valor:exp1.valor||exp2.valor,tipoDato:TipoDato.BOOLEANO}
        if(this.operador==OperadorLogico.NOT)
            return {valor:!exp1.valor,tipoDato:TipoDato.BOOLEANO}
        throw new Error_("Verificar operador relacional",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

   }
   //exp1 && exp2    exp1||exp2  !exp2
   public getAST(anterior: string): string {
       let contador = Contador.getInstancia()
        let resultado = ""
        if (this.operador == OperadorLogico.NOT) {
            let nodoNot = `n${contador.get()}`
            let nodoExp = `n${contador.get()}`
            resultado += `${nodoNot}[label=\"!\"];\n`
            resultado += `${nodoExp}[label=\"EXPRESION\"];\n`
            resultado += `${anterior}->${nodoNot};\n`
            resultado += `${anterior}->${nodoExp};\n`
            resultado += this.exp1.getAST(nodoExp)
            return resultado
        }
        let nodoExp1 = `n${contador.get()}`
        let nodoOperacion = `n${contador.get()}`
        let nodoExp2 = `n${contador.get()}`

        resultado += `${nodoExp1}[label=\"EXPRESION\"];\n`
        resultado +=  (`${nodoOperacion}[label=\"${this.operador}\"];\n`) 
        resultado += `${nodoExp2}[label=\"EXPRESION\"];\n`
        
        resultado += `${anterior}->${nodoExp1};\n`
        resultado += `${anterior}->${nodoOperacion};\n`
        resultado += `${anterior}->${nodoExp2};\n`
        resultado += this.exp1.getAST(nodoExp1)
        resultado += this.exp2.getAST(nodoExp2)
        return "";
   }
}

export enum OperadorLogico {
    AND="&&",
    OR="||",
    NOT="!",
}
