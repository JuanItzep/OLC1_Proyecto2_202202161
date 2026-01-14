import { agregarsimbolo } from "../AST/AST";
import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Simbolo, TipoSimbolo } from "../Entorno/Simbolo";
import { Error_, TipoError } from "../Errores/Error_";
import { Basico } from "../Expresiones/Basico";
import { Expresion } from "../Expresiones/Expresion";
import { TipoDato, TipoDeclaracion } from "../Expresiones/Tipos";
import { Instruccion } from "./Instruccion";

export class DeclaracionVariable extends Instruccion{
    private valor:any
    constructor(public tipoDeclaracion:TipoDeclaracion, private tipoDato:TipoDato,public ids:string[],private exp:Expresion|null,linea:number,columna:number){
        super(linea,columna)
    }
    public ejecutar(entorno:Entorno) {
        if (this.exp){
            const exp = this.exp.calcular(entorno)
        
        if (this.tipoDato!=exp.tipoDato)
            throw new Error_("Verifique los tipos de datos",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        for(const id of this.ids){
            this.valor=exp.valor
            entorno.guardarsimbolo(this.tipoDeclaracion,id,exp,this.tipoDato,TipoSimbolo.VARIABLE,this.linea,this.columna)
        }
        } else{
            for(const id of this.ids){
                const basic= new Basico("null",TipoDato.NULO,this.linea,this.columna)
                const resultado = basic.calcular(entorno)
                this.valor="nulo"
                entorno.guardarsimbolo(this.tipoDeclaracion,id,resultado,this.tipoDato,TipoSimbolo.VARIABLE,this.linea,this.columna)
            }
        }
        
    }
//     Let identificador : <TIPO> ;
// Let id1, id2, id3 : <TIPO> ;
// Let identificador : <TIPO> = <EXPRESION>;
// Let id1, id2, id3 : <TIPO> = <EXPRESION>;

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado=""
        let nodoDeclaracion = `n${contador.get()}`
         resultado += `${nodoDeclaracion}[label=\"DECLARACION\"];\n`
        let nodoVAr = `n${contador.get()}`
        resultado += `${nodoDeclaracion}->${nodoVAr};\n` 
        for(const id of this.ids){
            let nodoID = `n${contador.get()}`
            let nodoIDValor = `n${contador.get()}`
            resultado += `${nodoID}[label=\"ID\"];\n`
            resultado += `${nodoIDValor}[label=\"${id}\"];\n`
            resultado += `${nodoDeclaracion}->${nodoID};\n`
            resultado += `${nodoID}->${nodoIDValor};\n`
            const simbolo = new Simbolo(this.tipoDeclaracion,id,this.valor,this.tipoDato,TipoSimbolo.VARIABLE,this.linea,this.columna)
            agregarsimbolo(simbolo)
        }
        
        let nodoDP = `n${contador.get()}`
        let nodotipo = `n${contador.get()}`
        let nodoigual = `n${contador.get()}`
        let nodoexpresion = `n${contador.get()}`
        let nodoPYC = `n${contador.get()}`

        resultado += `${nodoVAr}[label=\"${this.tipoDeclaracion}\"];\n`
        resultado += `${nodoDP}[label=\":\"];\n`
        resultado += `${nodotipo}[label=\"${Tipoda[this.tipoDato]}\"];\n`
        resultado += `${nodoigual}[label=\"=\"];\n`
        if (this.exp){
            resultado += `${nodoexpresion}[label=\"EXPRESION\"];\n`
            resultado += `${nodoDeclaracion}->${nodoexpresion};\n`
            resultado += this.exp.getAST(nodoexpresion)
        }
        resultado += `${nodoPYC}[label=\";\"];\n`

        resultado += `${anterior}->${nodoDeclaracion};\n`
        resultado += `${nodoDeclaracion}->${nodoDP};\n`
        resultado += `${nodoDeclaracion}->${nodotipo};\n`
        resultado += `${nodoDeclaracion}->${nodoigual};\n`
        resultado += `${nodoDeclaracion}->${nodoPYC};\n`


        return resultado;
    }
}

const Tipoda=["Entero","Decimal","Booleano","Char","String","Nulo","VOID"]