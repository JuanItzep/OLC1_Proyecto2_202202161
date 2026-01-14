import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Return } from "../Instrucciones/Control/Return";
import { Expresion } from "./Expresion";
import { Resultado, TipoDato } from "./Tipos";

export class Relacional extends Expresion {

    constructor(private exp1: Expresion, private exp2: Expresion, private operador: OperadorRelacional, linea: number, columna: number) {
        super(linea, columna)
    }

    public calcular(entorno: Entorno): Resultado {
        const exp1 = this.exp1.calcular(entorno)
        const exp2 = this.exp2.calcular(entorno)
        const tipoBool = DominanteRelacional[exp1.tipoDato][exp2.tipoDato]
        if (tipoBool != TipoDato.BOOLEANO)
            throw new Error_("Verifique los tipos de datos para: " + this.operador,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        if (this.operador == OperadorRelacional.IGUALDAD) {
            if (exp1.tipoDato == TipoDato.CHAR && exp2.tipoDato != TipoDato.CHAR) {
                let aexp1 = parseInt(exp1.valor.charCodeAt(0))
                return { valor: aexp1 == exp2.valor, tipoDato: tipoBool }
            }
            if (exp2.tipoDato == TipoDato.CHAR && exp1.tipoDato != TipoDato.CHAR) {
                let aexp2 = parseInt(exp2.valor.charCodeAt(0))
                return { valor: exp1.valor == aexp2, tipoDato: tipoBool }
            }
            return { valor: exp1.valor == exp2.valor, tipoDato: tipoBool }
        }

        if (this.operador == OperadorRelacional.DISTINTO) {
            if (exp1.tipoDato == TipoDato.CHAR && exp2.tipoDato != TipoDato.CHAR) {
                let aexp1 = parseInt(exp1.valor.charCodeAt(0))
                return { valor: aexp1 != exp2.valor, tipoDato: tipoBool }
            }
            if (exp2.tipoDato == TipoDato.CHAR && exp1.tipoDato != TipoDato.CHAR) {
                let aexp2 = parseInt(exp2.valor.charCodeAt(0))
                return { valor: exp1.valor != aexp2, tipoDato: tipoBool }
            }
            return { valor: exp1.valor != exp2.valor, tipoDato: tipoBool }
        }

        if (this.operador == OperadorRelacional.MENOR) {
            if (exp1.tipoDato == TipoDato.NULO || exp2.tipoDato == TipoDato.NULO) {
                throw new Error_(`No se puede realizar la operacion ${exp1.valor} < ${exp2.valor}`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

            }
            if (exp1.tipoDato == TipoDato.CHAR && exp2.tipoDato != TipoDato.CHAR) {
                let aexp1 = parseInt(exp1.valor.charCodeAt(0))
                return { valor: aexp1 < exp2.valor, tipoDato: tipoBool }
            }
            if (exp2.tipoDato == TipoDato.CHAR && exp1.tipoDato != TipoDato.CHAR) {
                let aexp2 = parseInt(exp2.valor.charCodeAt(0))
                return { valor: exp1.valor < aexp2, tipoDato: tipoBool }
            }
            return { valor: exp1.valor < exp2.valor, tipoDato: tipoBool }
        }

        if (this.operador == OperadorRelacional.MENORIGUAL) {
            if (exp1.tipoDato == TipoDato.NULO || exp2.tipoDato == TipoDato.NULO) {
                throw new Error_(`No se puede realizar la operacion ${exp1.valor} <= ${exp2.valor}`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

            }
            if (exp1.tipoDato == TipoDato.CHAR && exp2.tipoDato != TipoDato.CHAR) {
                let aexp1 = parseInt(exp1.valor.charCodeAt(0))
                return { valor: aexp1 <= exp2.valor, tipoDato: tipoBool }
            }
            if (exp2.tipoDato == TipoDato.CHAR && exp1.tipoDato != TipoDato.CHAR) {
                let aexp2 = parseInt(exp2.valor.charCodeAt(0))
                return { valor: exp1.valor <= aexp2, tipoDato: tipoBool }
            }
            return { valor: exp1.valor <= exp2.valor, tipoDato: tipoBool }
        }

        if (this.operador == OperadorRelacional.MAYOR) {
            if (exp1.tipoDato == TipoDato.NULO || exp2.tipoDato == TipoDato.NULO) {
                throw new Error_(`No se puede realizar la operacion ${exp1.valor} > ${exp2.valor}`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 


            }
            if (exp1.tipoDato == TipoDato.CHAR && exp2.tipoDato != TipoDato.CHAR) {
                let aexp1 = parseInt(exp1.valor.charCodeAt(0))
                return { valor: aexp1 > exp2.valor, tipoDato: tipoBool }
            }
            if (exp2.tipoDato == TipoDato.CHAR && exp1.tipoDato != TipoDato.CHAR) {
                let aexp2 = parseInt(exp2.valor.charCodeAt(0))
                return { valor: exp1.valor > aexp2, tipoDato: tipoBool }
            }
            return { valor: exp1.valor > exp2.valor, tipoDato: tipoBool }
        }

        if (this.operador == OperadorRelacional.MAYORIGUAL) {
            if (exp1.tipoDato == TipoDato.NULO || exp2.tipoDato == TipoDato.NULO) {
                throw new Error_(`No se puede realizar la operacion ${exp1.valor} >= ${exp2.valor}`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

            }
            if (exp1.tipoDato == TipoDato.CHAR && exp2.tipoDato != TipoDato.CHAR) {
                let aexp1 = parseInt(exp1.valor.charCodeAt(0))
                return { valor: aexp1 >= exp2.valor, tipoDato: tipoBool }
            }
            if (exp2.tipoDato == TipoDato.CHAR && exp1.tipoDato != TipoDato.CHAR) {
                let aexp2 = parseInt(exp2.valor.charCodeAt(0))
                return { valor: exp1.valor >= aexp2, tipoDato: tipoBool }
            }
            return { valor: exp1.valor >= exp2.valor, tipoDato: tipoBool }
        }
        throw new Error_("Verificar operador relacional",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

    }
    //ej: exp1 ==exp2    exp1!=exp2
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""
        let nodoExp1 = `n${contador.get()}`
        let nodoRelacional = `n${contador.get()}`
        let nodoExp2 = `n${contador.get()}`

        resultado += `${nodoExp1}[label=\"EXPRESION\"];\n`
        resultado +=  (`${nodoRelacional}[label=\"${this.operador}\"];\n`) 
        resultado += `${nodoExp2}[label=\"EXPRESION\"];\n`

        resultado += `${anterior}->${nodoExp1};\n`
        resultado += `${anterior}->${nodoRelacional};\n`
        resultado += `${anterior}->${nodoExp2};\n`
        resultado += this.exp1.getAST(nodoExp1)
        resultado += this.exp2.getAST(nodoExp2)
        return resultado;
    }
}

const DominanteRelacional = [
    [TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.BOOLEANO],
    [TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.BOOLEANO],
    [TipoDato.NULO, TipoDato.NULO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.NULO, TipoDato.BOOLEANO],
    [TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.BOOLEANO, TipoDato.NULO, TipoDato.BOOLEANO],
    [TipoDato.NULO, TipoDato.NULO, TipoDato.NULO, TipoDato.NULO, TipoDato.BOOLEANO, TipoDato.BOOLEANO],
    [TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.BOOLEANO, TipoDato.BOOLEANO],
]
export enum OperadorRelacional {
    IGUALDAD = "==",
    DISTINTO = "!=",
    MENOR = "<",
    MENORIGUAL = "<=",
    MAYOR = ">",
    MAYORIGUAL = ">=",
}
