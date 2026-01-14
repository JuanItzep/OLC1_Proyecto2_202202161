import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Error_, TipoError } from "../../Errores/Error_";
import { Expresion } from "../../Expresiones/Expresion";
import { TipoDato } from "../../Expresiones/Tipos";
import { Bloque } from "../Bloque";
import { Break } from "../Control/Break";
import { Continue } from "../Control/Continue";
import { Return } from "../Control/Return";
import { Instruccion } from "../Instruccion";

export class Fn_While extends Instruccion {

    constructor(private condicion: Expresion, private instrucciones: Bloque, linea: number, columna: number) {
        super(linea, columna);
    }

    public ejecutar(entorno: Entorno) {
        
        let cond = this.condicion.calcular(entorno);
        if (cond.tipoDato != TipoDato.BOOLEANO)
            throw new Error_("Ciclo while la condicion No es booleana",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        while (cond.valor == true) {
            const nuevoEntorno= new Entorno(entorno)
            const transfer = this.instrucciones.ejecutar(nuevoEntorno);
            if (transfer instanceof Break) break;
            if (transfer instanceof Return) return transfer;
            cond = this.condicion.calcular(nuevoEntorno);
        }
    }

    // while ( <EXPRESION> ) {
    //     <INSTRUCCIONES>
    //     }
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""
        let nodoFWhile = `n${contador.get()}`

        let nodoWhile = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoCond = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoCor1 = `n${contador.get()}`
        let nodoInstrucciones = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`

        resultado += `${nodoFWhile}[label=\"FUNCION WHILE\"];\n`

        resultado += `${nodoWhile}[label=\"WHILE\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodoCond}[label=\"CONDICION\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoCor1}[label=\"{\"];\n`
        resultado += `${nodoInstrucciones}[label=\"INSTRUCCIONES\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`

        resultado += `${anterior}->${nodoFWhile};\n`

        resultado += `${nodoFWhile}->${nodoWhile};\n`
        resultado += `${nodoFWhile}->${nodoPar1};\n`
        resultado += `${nodoFWhile}->${nodoCond};\n`
        resultado += `${nodoFWhile}->${nodoPar2};\n`
        resultado += `${nodoFWhile}->${nodoCor1};\n`
        resultado += `${nodoFWhile}->${nodoInstrucciones};\n`
        resultado += `${nodoFWhile}->${nodoCor2};\n`

        resultado+= this.condicion.getAST(nodoCond)
        resultado+= this.instrucciones.getAST(nodoInstrucciones)
        return resultado;
    }
}
