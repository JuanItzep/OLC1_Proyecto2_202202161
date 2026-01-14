import { agregarError } from "../../AST/AST";
import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Error_ } from "../../Errores/Error_";
import { Expresion } from "../../Expresiones/Expresion";
import { Instruccion } from "../Instruccion";
import { Break } from "./Break";

export class cases extends Instruccion{
    constructor(private exp:Expresion|null,private instrucciones:[Instruccion],linea:number,columna:number){
        super(linea,columna);
    }

    public ejecutar(entorno: Entorno) {
        const nuevoEntorno = new Entorno(entorno);
        for (const element of this.instrucciones){
            try {
                const transfer = element.ejecutar(nuevoEntorno);
                if (transfer instanceof Break) return transfer;
            } catch (error) {
                agregarError(error as Error_) 
            }
            }
    }
    public getcase(entorno:Entorno){
        if (this.exp){
            const exp= this.exp.calcular(entorno)
            return exp
        }
        return this.exp
    }

//     case <EXPRESION> :
// <INSTRUCCIONES>

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoCase = `n${contador.get()}`
        let nodoCond = `n${contador.get()}`
        let nodoDP = `n${contador.get()}`
        let nodoInstrucciones = `n${contador.get()}`

        
        
        resultado += `${nodoDP}[label=\":\"];\n`
        resultado += `${nodoInstrucciones}[label=\"INSTRUCCIONES\"];\n`

        resultado += `${anterior}->${nodoCase};\n`
        
        if(this.exp){
            resultado += `${nodoCase}[label=\"CASE\"];\n`
            resultado += `${nodoCond}[label=\"CONDICION\"];\n`
            resultado+= this.exp.getAST(nodoCond)
            resultado += `${anterior}->${nodoCond};\n`
        } else{
            resultado += `${nodoCase}[label=\"DEFAULT\"];\n` 
        }
        resultado += `${anterior}->${nodoDP};\n`
        for(const instruccion of this.instrucciones){
            let nodoinstruccion = `n${contador.get()}`
            resultado += `${nodoinstruccion}[label=\"INSTRUCCION\"];\n`
            resultado += `${nodoInstrucciones}->${nodoinstruccion};\n`
            resultado+= instruccion.getAST(nodoinstruccion)
        }
        
        return resultado;
    }
}