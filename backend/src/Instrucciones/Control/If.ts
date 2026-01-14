import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Error_, TipoError } from "../../Errores/Error_";
import { Expresion } from "../../Expresiones/Expresion";
import { Resultado, TipoDato } from "../../Expresiones/Tipos";
import { Bloque } from "../Bloque";
import { Instruccion } from "../Instruccion";
import { Break } from "./Break";
import { Continue } from "./Continue";
import { Return } from "./Return";

export class Fn_if extends Instruccion{
    private resultado_condicion:any
    constructor(private condicion:Expresion,private instruccionesV:Bloque,private instruccionesF:Bloque,linea:number, columna: number){
        super(linea,columna);
    }
    public ejecutar(entorno: Entorno) {
        const condicion = this.condicion.calcular(entorno);
        if (condicion instanceof Return) throw new Error_("no se puede usar como instancia return para condiicon",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
        if (condicion.tipoDato!=TipoDato.BOOLEANO)
            throw new Error_("La condición no es booleana",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        this.resultado_condicion=condicion
        const nuevoEntorno = new Entorno(entorno)
        if (condicion.valor==true){
                const transfer =  this.instruccionesV.ejecutar(nuevoEntorno);

           if (transfer) return transfer;      
        }else if(this.instruccionesF!=null){//Else
                const transfer = this.instruccionesF.ejecutar(nuevoEntorno)
                if (transfer) return transfer;
        }

    }
//     if ( <EXPRESION> ) { <INSTRUCCIONES> }
// |
// if ( <EXPRESION> ) { <INSTRUCCIONES> } else {
// <INSTRUCCIONES> }
// |
// if ( <EXPRESION> ) { <INSTRUCCIONES> } else <IF>
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFIF = `n${contador.get()}`

        let nodoIF = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoCond = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoCor1 = `n${contador.get()}`
        let nodoInstruccionesV = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`

        resultado += `${nodoFIF}[label=\"FUNCION IF\"];\n`

        resultado += `${nodoIF}[label=\"IF\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodoCond}[label=\"CONDICION\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoCor1}[label=\"{\"];\n`
        resultado += `${nodoInstruccionesV}[label=\"INSTRUCCIONES\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`

        resultado += `${anterior}->${nodoFIF};\n`

        resultado += `${nodoFIF}->${nodoIF};\n`
        resultado += `${nodoFIF}->${nodoPar1};\n`
        resultado += `${nodoFIF}->${nodoCond};\n`
        resultado += `${nodoFIF}->${nodoPar2};\n`
        resultado += `${nodoFIF}->${nodoCor1};\n`
        resultado += `${nodoFIF}->${nodoInstruccionesV};\n`
        resultado += `${nodoFIF}->${nodoCor2};\n`

        if (this.resultado_condicion.valor==true){
            resultado+= this.instruccionesV.getAST(nodoInstruccionesV)
        } else if(this.instruccionesF!=null){           
                let nodoELSE = `n${contador.get()}`
                let nodoCor1 = `n${contador.get()}`
                let nodoInstruccionesF = `n${contador.get()}`
                let nodoCor2 = `n${contador.get()}`
                resultado += `${nodoELSE}[label=\"ELSE\"];\n`
                resultado += `${nodoCor1}[label=\"{\"];\n`
                resultado += `${nodoInstruccionesF}[label=\"INSTRUCCIONES\"];\n`
                resultado += `${nodoCor2}[label=\"}\"];\n`

                resultado += `${nodoFIF}->${nodoELSE};\n`
                resultado += `${nodoFIF}->${nodoPar2};\n`
                resultado += `${nodoFIF}->${nodoCor1};\n`
                resultado += `${nodoFIF}->${nodoInstruccionesF};\n`
                resultado += `${nodoFIF}->${nodoCor2};\n`
                resultado+= this.instruccionesV.getAST(nodoInstruccionesF)
        }
        return resultado;
    }
}
