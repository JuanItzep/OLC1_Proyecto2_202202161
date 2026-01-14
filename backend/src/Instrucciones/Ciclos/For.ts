import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Error_, TipoError } from "../../Errores/Error_";
import { Expresion } from "../../Expresiones/Expresion";
import { TipoDato } from "../../Expresiones/Tipos";
import { AsignacionVariable } from "../AsignacionVariable";
import { Bloque } from "../Bloque";
import { Break } from "../Control/Break";
import { Return } from "../Control/Return";
import { DeclaracionVariable } from "../DeclaracionVariable";
import { Decremento } from "../Decremento";
import { Incremento } from "../Incremento";
import { Instruccion } from "../Instruccion";



export class Fn_for extends Instruccion{

    constructor(private var_control:AsignacionVariable|DeclaracionVariable, private condicion:Expresion,private actualizacion:Incremento|Decremento,private instrucciones:Bloque,linea:number, columna:number){
        super(linea,columna);
    }
    public ejecutar(entorno: Entorno) {
        //crear nuevo entorno para el control del for
        const nuevoEntorno = new Entorno(entorno)
        //declarar o asignar variable
        this.var_control.ejecutar(nuevoEntorno)
        //calcular condicion
        let cond = this.condicion.calcular(nuevoEntorno);
        if (cond.tipoDato!=TipoDato.BOOLEANO)
            throw new Error_("Ciclo For la condicion No es booleana",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 

        while(cond.valor==true){
            const EntornoCiclico = new Entorno(nuevoEntorno)
            const transfer = this.instrucciones.ejecutar(EntornoCiclico);
            
            if (transfer instanceof Break) break;
            //hacer actualizacion
            this.actualizacion.ejecutar(EntornoCiclico)
            //realizar conidcion
            cond = this.condicion.calcular(EntornoCiclico)
        }
    }

    // for ( <DECLARACION> ; <CONDICIÓN> ; <ACTUALIZACIÓN> ) {
    //     <INSTRUCCIONES>
    //     }
    //     for ( <ASIGNACIÓN> ; <CONDICIÓN> ; <ACTUALIZACIÓN> ) {
    //     <INSTRUCCIONES>
    //     }
        
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoFFor = `n${contador.get()}`

        let nodoFor = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoDECASIGN = `n${contador.get()}`
        let nodoPYC1 = `n${contador.get()}`
        let nodoCOND = `n${contador.get()}`
        let nodoPYC2 = `n${contador.get()}`  
        let nodoACTU = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoCOR1 = `n${contador.get()}`
        let nodoInstrucciones = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`

        resultado += `${nodoFFor}[label=\"FUNCION FOR\"];\n`

        resultado += `${nodoFor}[label=\"FOR\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        if(this.var_control instanceof DeclaracionVariable){
            resultado += `${nodoDECASIGN}[label=\"DECLARACION\"];\n`
        } else{
            resultado += `${nodoDECASIGN}[label=\"ASIGNACION\"];\n`
        }
        resultado += `${nodoPYC1}[label=\";\"];\n`
        resultado += `${nodoCOND}[label=\"CONDICION\"];\n`
        resultado += `${nodoPYC2}[label=\";\"];\n`
        resultado += `${nodoACTU}[label=\"ACTUALIZACION\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoCOR1}[label=\"{\"];\n`
        resultado += `${nodoInstrucciones}[label=\"INSTUCCIONES\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`

        resultado += `${anterior}->${nodoFFor};\n`
        resultado += `${nodoFFor}->${nodoFor};\n`
        resultado += `${nodoFFor}->${nodoPar1};\n`
        resultado += `${nodoFFor}->${nodoDECASIGN};\n`
        resultado += `${nodoFFor}->${nodoPYC1};\n`
        resultado += `${nodoFFor}->${nodoCOND};\n`
        resultado += `${nodoFFor}->${nodoPYC2};\n`
        resultado += `${nodoFFor}->${nodoACTU};\n`
        resultado += `${nodoFFor}->${nodoPar2};\n`
        resultado += `${nodoFFor}->${nodoCOR1};\n`
        resultado += `${nodoFFor}->${nodoInstrucciones};\n`
        resultado += `${nodoFFor}->${nodoCor2};\n`

        resultado+= this.var_control.getAST(nodoDECASIGN)
        resultado+= this.condicion.getAST(nodoCOND)
        resultado+= this.actualizacion.getAST(nodoACTU)
        resultado+= this.instrucciones.getAST(nodoInstrucciones)
        return resultado;
    }
}