
import { agregarError } from "../AST/AST";
import Contador from "../AST/Contador";
import { Entorno } from "../Entorno/Entorno";
import { Error_ } from "../Errores/Error_";
import { Break } from "./Control/Break";
import { Continue } from "./Control/Continue";
import { Return } from "./Control/Return";


import { Instruccion } from "./Instruccion";

export class Bloque extends Instruccion{
    constructor(private instrucciones:[Instruccion],linea:number,columna:number){
        super(linea,columna);
    }

    public ejecutar(nuevoEntorno: Entorno) {
        for (const element of this.instrucciones){
                try{
                    const transfer = element.ejecutar(nuevoEntorno);
                    if (transfer instanceof Break || transfer instanceof Continue || transfer instanceof Return) return transfer;
                } catch(error){
                    agregarError(error as Error_)
                }
                

            }
    
    }
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""
        for(const instruccion of this.instrucciones){
            let nodoInstruccion = `n${contador.get()}`
            resultado += `${nodoInstruccion}[label=\"INSTRUCCION\"];\n`
            resultado += `${anterior}->${nodoInstruccion};\n`
            resultado+= instruccion.getAST(nodoInstruccion)
        }

        return resultado;
    }
}
