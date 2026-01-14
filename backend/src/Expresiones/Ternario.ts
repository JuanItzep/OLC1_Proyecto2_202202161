import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_, TipoError } from "../Errores/Error_";
import { Return } from "../Instrucciones/Control/Return";
import { Expresion } from "./Expresion";
import { Resultado, TipoDato } from "./Tipos";

export class Ternario extends Expresion{

    constructor(private condicion:Expresion,private exp1:Expresion,private exp2:Expresion,linea:number,columna:number){
        super(linea, columna)
    }
    public calcular(entorno:Entorno): Resultado {
        const condicion = this.condicion.calcular(entorno)

        if (condicion.tipoDato!=TipoDato.BOOLEANO)
            throw new Error_("La condición de operacion ternaria no es booleana",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        if(condicion.valor==true){
            //primera condicion del ternario
            return  this.exp1.calcular(entorno)
        } else{
            return  this.exp2.calcular(entorno)
        }
    }
    //if (<CONDICIÓN>) <EXPRESION> ':' <EXPRESION>

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoIf = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodocond = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoexp1 = `n${contador.get()}`
        let nododp = `n${contador.get()}`
        let nodoexp2 = `n${contador.get()}`

        resultado += `${nodoIf}[label=\"IF\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodocond}[label=\"CONDICION\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoexp1}[label=\"EXPRESION\"];\n`
        resultado += `${nododp}[label=\":\"];\n`
        resultado += `${nodoexp2}[label=\"EXPRESION\"];\n`

        resultado += `${anterior}->${nodoIf};\n`
        resultado += `${anterior}->${nodoPar1};\n`
        resultado += `${anterior}->${nodocond};\n`
        resultado += `${anterior}->${nodoPar2};\n`
        resultado += `${anterior}->${nodoexp1};\n`
        resultado += `${anterior}->${nododp};\n`
        resultado += `${anterior}->${nodoexp2};\n`


        resultado+= this.condicion.getAST(nodocond)
        resultado+= this.condicion.getAST(nodoexp1)
        resultado+= this.condicion.getAST(nodoexp2)
        
        return resultado;
    }
}