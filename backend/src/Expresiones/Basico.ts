import { TipoDato } from "./Tipos"
import { Resultado } from "./Tipos"
import { Expresion } from "./Expresion"
import { Entorno } from "../Entorno/Entorno"
import Contador from "../AST/Contador"

export class Basico extends Expresion{
    private valor:string
    private tipo:TipoDato
    constructor(valor:string,tipo:TipoDato,linea:number,columna:number){
        super(linea,columna)
        this.tipo = tipo
        this.valor = valor
    }

    public calcular(entorno:Entorno): Resultado {

        if (this.tipo==TipoDato.ENTERO)
            return {valor:parseInt(this.valor),tipoDato:this.tipo}
        if (this.tipo==TipoDato.DECIMAL)
            return {valor:parseFloat(this.valor),tipoDato:this.tipo}
        if (this.tipo==TipoDato.BOOLEANO)
            if (this.valor.toLocaleLowerCase()=="true")
                return {valor:true,tipoDato:this.tipo}
            else
                return {valor:false,tipoDato:this.tipo}
        // Strings 
        if (this.tipo==TipoDato.STRING)
            return {valor:this.valor.toString(),tipoDato:this.tipo} //string
        // Caracter
        if(this.tipo==TipoDato.CHAR)
            return {valor:this.valor.toString(),tipoDato:this.tipo} //char
        return {valor:this.valor.toString(),tipoDato:this.tipo}//nulo
    }

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoNativo = `n${contador.get()}`
        let nodoNativoValor = `n${contador.get()}`

        resultado += `${nodoNativo}[label=\"Nativo\"];\n`
        resultado += `${nodoNativoValor}[label=\"${this.valor}\"];\n`
        resultado += `${anterior}->${nodoNativo};\n`
        resultado += `${nodoNativo}->${nodoNativoValor};\n`
        return resultado;
    }
}

