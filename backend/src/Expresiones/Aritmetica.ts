import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Return } from "../Instrucciones/Control/Return";
import { Expresion } from "./Expresion";
import { Resultado, TipoDato } from "./Tipos";

export class Aritmetica extends Expresion{
   
    constructor(private operador1:Expresion,private operador2:Expresion,private operador:OpAritmetico,linea:number,columna:number){
        super(linea, columna)
    }

    public calcular(entorno:Entorno): Resultado {
        const exp1 = this.operador1.calcular(entorno)    
        const exp2 = this.operador2.calcular(entorno)   
        if (this.operador==OpAritmetico.SUMA){
            const tipoDominante = DominanteSuma[exp1.tipoDato][exp2.tipoDato]
            if (tipoDominante==TipoDato.ENTERO || tipoDominante==TipoDato.DECIMAL){
                //validar si son de tipo caracter
                if(exp1.tipoDato==TipoDato.CHAR){
                    let aexp1= parseInt(exp1.valor.charCodeAt(0)) //parsear el ascii a entero
                    return {valor:aexp1+exp2.valor,tipoDato:tipoDominante}
                }
                if(exp2.tipoDato==TipoDato.CHAR){
                    let aexp2= parseInt(exp2.valor.charCodeAt(0))// parsear el ascii a entero
                    return {valor:exp1.valor+aexp2,tipoDato:tipoDominante}
                }
                return {valor:exp1.valor+exp2.valor,tipoDato:tipoDominante}

            }                
            if (tipoDominante==TipoDato.STRING)
                return {valor:exp1.valor.toString()+exp2.valor.toString(),tipoDato:tipoDominante}
            throw new Error_(`El valor '${exp1.valor}' no se puede sumar con '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        }

        if (this.operador==OpAritmetico.RESTA){
            const tipoDominante = DominanteResta[exp1.tipoDato][exp2.tipoDato]
            if (tipoDominante==TipoDato.ENTERO || tipoDominante==TipoDato.DECIMAL){
                //validar si son de tipo caracter
                if(exp1.tipoDato==TipoDato.CHAR){
                    let aexp1= parseInt(exp1.valor.charCodeAt(0)) //parsear el ascii a entero
                    return {valor:aexp1-exp2.valor,tipoDato:tipoDominante}
                }
                if(exp2.tipoDato==TipoDato.CHAR){
                    let aexp2= parseInt(exp2.valor.charCodeAt(0))// parsear el ascii a entero
                    return {valor:exp1.valor-aexp2,tipoDato:tipoDominante}
                }
                return {valor:exp1.valor-exp2.valor,tipoDato:tipoDominante}
            }
            throw new Error_(`El valor '${exp1.valor}' no se puede restar con '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        }

        if (this.operador==OpAritmetico.PRODUCTO){
            const tipoDominante = DominanteProducto[exp1.tipoDato][exp2.tipoDato]
            if (tipoDominante==TipoDato.ENTERO || tipoDominante==TipoDato.DECIMAL){
                if(exp1.tipoDato==TipoDato.CHAR){
                    let aexp1= parseInt(exp1.valor.charCodeAt(0)) //parsear el ascii a entero
                    return {valor:aexp1*exp2.valor,tipoDato:tipoDominante}
                }
                if(exp2.tipoDato==TipoDato.CHAR){
                    let aexp2= parseInt(exp2.valor.charCodeAt(0))// parsear el ascii a entero
                    return {valor:exp1.valor*aexp2,tipoDato:tipoDominante}
                }

                return {valor:exp1.valor*exp2.valor,tipoDato:tipoDominante}
            
            }
            throw new Error_(`El valor '${exp1.valor}' no se puede multiplicar con '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        }

        if (this.operador==OpAritmetico.DIVISION){
            const tipoDominante = DominanteDivision[exp1.tipoDato][exp2.tipoDato]
            if (tipoDominante==TipoDato.ENTERO || tipoDominante==TipoDato.DECIMAL){
                //verificar si es dato char
                if(exp1.tipoDato==TipoDato.CHAR){
                    let aexp1= parseInt(exp1.valor.charCodeAt(0)) //parsear el ascii a entero
                    if (exp2.valor==0)
                        throw new Error_("No se puede dividir entre 0",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
                    else 
                        return {valor:aexp1/exp2.valor,tipoDato:tipoDominante}
                }
                if(exp2.tipoDato==TipoDato.CHAR){
                    let aexp2= parseInt(exp2.valor.charCodeAt(0))// parsear el ascii a entero
                    
                    if (aexp2==0)
                        throw new Error_("No se puede dividir entre 0",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
                    else 
                        return {valor:exp1.valor/aexp2,tipoDato:tipoDominante}
                }
                if (exp2.valor==0)
                    throw new Error_("No se puede dividir entre 0",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
                else 
                    return {valor:exp1.valor/exp2.valor,tipoDato:tipoDominante}
            } 
            throw new Error_(`El valor '${exp1.valor}' no se puede dividir con '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
          
        }
        if (this.operador==OpAritmetico.POTENCIA){
            const tipoDominante = DominantePotencia[exp1.tipoDato][exp2.tipoDato]
            if (tipoDominante==TipoDato.ENTERO || tipoDominante==TipoDato.DECIMAL){
                return {valor:exp1.valor**exp2.valor,tipoDato:tipoDominante}
            }
            throw new Error_(`El valor '${exp1.valor}' no se puede potenciar con '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        }
        if (this.operador==OpAritmetico.RAIZ){
            const tipoDominante = DominanteRaiz[exp1.tipoDato][exp2.tipoDato]
            if(tipoDominante==TipoDato.DECIMAL){
                if (exp1.valor < 0 && exp2.valor % 2 === 0) {
                    throw new Error_(`No se puede calcular la raíz '${exp2.valor}-ésima de un número negativo.`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

                }
                return {valor:(Math.exp(Math.log(exp1.valor) / exp2.valor)),tipoDato:tipoDominante}
            }
        }
        if (this.operador==OpAritmetico.MODULO){
            const tipoDominante = DominanteRaiz[exp1.tipoDato][exp2.tipoDato]
            if(tipoDominante==TipoDato.DECIMAL){
                if(exp2.valor!=0)
                    return {valor:exp1.valor%exp2.valor,tipoDato:tipoDominante}
                throw new Error_(`No se puede calcular modulo de '${exp1.valor}' con '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

            }
        }
        if (this.operador==OpAritmetico.NEGACION){
            const tipoDominante= DominanteNegacion[exp1.tipoDato][exp2.tipoDato]
            if(tipoDominante==TipoDato.DECIMAL|| tipoDominante==TipoDato.ENTERO){
                return {valor:exp1.valor-exp2.valor,tipoDato:tipoDominante}
            }
            throw new Error_(`No se puede realizar negacion de '${exp2.valor}'`,this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        }
        return {valor:null,tipoDato:TipoDato.NULO}
    }

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""
        if (this.operador == OpAritmetico.NEGACION) {
            let nodoNegacion = `n${contador.get()}`
            let nodoExp = `n${contador.get()}`
            resultado += `${nodoNegacion}[label=\"-\"];\n`
            resultado += `${nodoExp}[label=\"EXPRESION\"];\n`
            resultado += `${anterior}->${nodoNegacion};\n`
            resultado += `${anterior}->${nodoExp};\n`
            resultado += this.operador2.getAST(nodoExp)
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
        resultado += this.operador1.getAST(nodoExp1)
        resultado += this.operador2.getAST(nodoExp2)

        return resultado;
    }
}

const DominanteSuma = [
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.ENTERO,TipoDato.ENTERO,TipoDato.STRING,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.STRING,TipoDato.NULO],
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.STRING,TipoDato.NULO],
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.STRING,TipoDato.STRING,TipoDato.NULO],
    [TipoDato.STRING,TipoDato.STRING,TipoDato.STRING,TipoDato.STRING,TipoDato.STRING,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]

const DominanteResta = [
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.ENTERO,TipoDato.ENTERO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]


const DominanteProducto = [
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.ENTERO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]

const DominanteDivision = [
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]

const DominantePotencia = [
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]

const DominanteRaiz = [
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.DECIMAL,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]

const DominanteNegacion = [
    [TipoDato.ENTERO,TipoDato.DECIMAL,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
    [TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO,TipoDato.NULO],
]

export enum OpAritmetico{
    SUMA="+",
    RESTA="-",
    PRODUCTO="*",
    DIVISION="/",
    POTENCIA="^",
    RAIZ="$",
    MODULO="%",
    NEGACION="NEG",
}

