import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { TipoSimbolo } from "../../Entorno/Simbolo";
import { TipoDato, TipoDeclaracion } from "../../Expresiones/Tipos";
import { Bloque } from "../Bloque";
import { DeclaracionVariable } from "../DeclaracionVariable";
import { Instruccion } from "../Instruccion";

export class Funcion extends Instruccion{
    constructor(public tipoDato:TipoDato,public id:string,public parametros:DeclaracionVariable[],public instrucciones:Bloque,public tipoSimbolo:TipoSimbolo,linea:number, columna:number){
        super(linea,columna)
    }
    public ejecutar(entorno: Entorno) {
        const global = entorno.obtenerGlobal()
        global.guardarsimbolo(TipoDeclaracion.CONST,this.id,this,this.tipoDato,this.tipoSimbolo,this.linea,this.columna)
    }

    // function void <ID> ( <PARAMETROS> ) {
    //     <INSTRUCCIONES>
    //     }
        
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFuncionPADRE = `n${contador.get()}`
        let nodoFuncion = `n${contador.get()}`
        let nodoTipoDat = `n${contador.get()}`
        let nodoTipo = `n${contador.get()}`
        let nodoID = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoParametros = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoCor1 = `n${contador.get()}`
        let nodoInstrucciones = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`

        resultado += `${nodoFuncionPADRE}[label=\"FUNCION\"];\n`
        resultado += `${nodoFuncion}[label=\"FUNCTION\"];\n`
        resultado += `${nodoTipoDat}[label=\"TIPO\"];\n`
        resultado += `${nodoTipo}[label=\"${Tipoda[this.tipoDato]}\"];\n`
        resultado += `${nodoID}[label=\"ID\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodoParametros}[label=\"PARAMETROS\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoCor1}[label=\"{\"];\n`
        resultado += `${nodoInstrucciones}[label=\"NSTRUCCIONES\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`

        resultado += `${anterior}->${nodoFuncionPADRE};\n`
        resultado += `${nodoFuncionPADRE}->${nodoFuncion};\n`
        resultado += `${nodoFuncionPADRE}->${nodoTipoDat};\n`
        resultado += `${nodoTipoDat}->${nodoTipo};\n`
        resultado += `${nodoFuncionPADRE}->${nodoID};\n`
        resultado += `${nodoID}->${nodoIDS};\n`
        resultado += `${nodoFuncionPADRE}->${nodoPar1};\n`
        resultado += `${nodoFuncionPADRE}->${nodoParametros};\n`
        resultado += `${nodoFuncionPADRE}->${nodoPar2};\n`
        resultado += `${nodoFuncionPADRE}->${nodoCor1};\n`
        resultado += `${nodoFuncionPADRE}->${nodoInstrucciones};\n`
        resultado += `${nodoFuncionPADRE}->${nodoCor2};\n`

        for(const param of this.parametros){
            resultado+= param.getAST(nodoParametros)
        }
        resultado+= this.instrucciones.getAST(nodoInstrucciones)
        return resultado;
    }
}


const Tipoda=["Entero","Decimal","Booleano","Char","String","Nulo","VOID"]