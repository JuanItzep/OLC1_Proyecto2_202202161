import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Bloque } from "../Bloque";
import { Break } from "../Control/Break";
import { Return } from "../Control/Return";
import { Instruccion } from "../Instruccion";


export class Fn_loop extends Instruccion{

    constructor(private instrucciones:Bloque,linea:number, columna:number){
        super(linea,columna);
    }

    public ejecutar(entorno: Entorno) {
        while(true){
            const nuevoEntorno= new Entorno(entorno)
            const transfer = this.instrucciones.ejecutar(nuevoEntorno);
            if (transfer instanceof Break) break;
            if(transfer instanceof Return) break;
        }
    }

    // loop {
    //     <INSTRUCCIONES>
    //     }
        
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFLoop = `n${contador.get()}`

        let nodoLoop = `n${contador.get()}`
        let nodoCor1 = `n${contador.get()}`
        let nodoInstrucciones = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`

        resultado += `${nodoFLoop}[label=\"FUNCION LOOP\"];\n`

        resultado += `${nodoLoop}[label=\"LOOP\"];\n`
        resultado += `${nodoCor1}[label=\"{\"];\n`
        resultado += `${nodoInstrucciones}[label=\"INSTRUCCIONES\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`

        resultado += `${anterior}->${nodoFLoop};\n`

        resultado += `${nodoFLoop}->${nodoLoop};\n`
        resultado += `${nodoFLoop}->${nodoCor1};\n`
        resultado += `${nodoFLoop}->${nodoInstrucciones};\n`
        resultado += `${nodoFLoop}->${nodoCor2};\n`

        resultado+= this.instrucciones.getAST(nodoInstrucciones)
        return resultado;
    }
}