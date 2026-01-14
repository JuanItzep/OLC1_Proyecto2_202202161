import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Error_, TipoError } from "../../Errores/Error_";
import { Expresion } from "../../Expresiones/Expresion";
import { TipoDato } from "../../Expresiones/Tipos";
import { Bloque } from "../Bloque";
import { Break } from "../Control/Break";
import { Continue } from "../Control/Continue";
import { Instruccion } from "../Instruccion";



export class Fn_doUntil extends Instruccion{
    constructor(private instrucciones:Bloque, private condicion:Expresion,linea:number, columna:number){
        super(linea,columna);
    }
    public ejecutar(entorno: Entorno) {
        let cond = this.condicion.calcular(entorno);
       if (cond.tipoDato!=TipoDato.BOOLEANO)
            throw new Error_("Ciclo while la condicion No es booleana",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

       do {
            const EntornoCiclico = new Entorno(entorno)
            const transfer = this.instrucciones.ejecutar(EntornoCiclico);
            if (transfer instanceof Break) break;
            cond = this.condicion.calcular(EntornoCiclico);
       } while (cond.valor==true);
    }
    // do {
    //     <INSTRUCCIONES>
    //     } until ( <EXPRESION> ) ;
        
        
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFDo = `n${contador.get()}`

        let nodoDo = `n${contador.get()}`
        let nodoCor1 = `n${contador.get()}`
        let nodoInstrucciones = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`
        let nodoUntil = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoCond = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoPYC = `n${contador.get()}`
        
        resultado += `${nodoFDo}[label=\"FUNCION DO UNTIL\"];\n`

        resultado += `${nodoDo}[label=\"DO\"];\n`
        resultado += `${nodoCor1}[label=\"{\"];\n`
        resultado += `${nodoInstrucciones}[label=\"INSTRUCCIONES\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`
        resultado += `${nodoUntil}[label=\"UNTIL\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodoCond}[label=\"CONDICION\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoPYC}[label=\";\"];\n`

        resultado += `${anterior}->${nodoFDo};\n`

        resultado += `${nodoFDo}->${nodoDo};\n`
        resultado += `${nodoFDo}->${nodoCor1};\n`
        resultado += `${nodoFDo}->${nodoInstrucciones};\n`
        resultado += `${nodoFDo}->${nodoCor2};\n`
        resultado += `${nodoFDo}->${nodoUntil};\n`
        resultado += `${nodoFDo}->${nodoPar1};\n`
        resultado += `${nodoFDo}->${nodoCond};\n`
        resultado += `${nodoFDo}->${nodoPar2};\n`
        resultado += `${nodoFDo}->${nodoPYC};\n`

        resultado+= this.instrucciones.getAST(nodoInstrucciones)
        resultado+= this.condicion.getAST(nodoCond)
        
        return resultado;
    }
}