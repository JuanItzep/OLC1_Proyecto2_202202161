import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { Error_, TipoError } from "../../Errores/Error_";
import { Expresion } from "../../Expresiones/Expresion";
import { Bloque } from "../Bloque";
import { Instruccion } from "../Instruccion";
import { Break } from "./Break";
import { cases } from "./Case";
import { Continue } from "./Continue";


export class Fn_switch extends Instruccion {
    public casosEjecutados:any                                         //se quito el null
    constructor(private expresion: Expresion, private listaCasos: [cases], linea: number, columna: number) {
        super(linea, columna);
    }
    public ejecutar(entorno: Entorno) {
        const nuevoEntorno = new Entorno(entorno);
        const Valor_buscado = this.expresion.calcular(nuevoEntorno)
        this.casosEjecutados=[]
        if (this.listaCasos ) {//lista de casos y default
            let Case_founded = false
            //recorrer lista de casos
            for (const element of this.listaCasos) {
                try {
                    const expCase = element.getcase(nuevoEntorno)
                    if (expCase) {
                        if (expCase.tipoDato != Valor_buscado.tipoDato){
                            throw new Error_("Case switch, no coinciden el tipo de dato de las expresiones",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
                        }
                            
                        if (!Case_founded) {
                            if (expCase.valor == Valor_buscado.valor) {
                                this.casosEjecutados.push(element)
                                Case_founded = true;
                                const transfer = element.ejecutar(nuevoEntorno);
                                if (transfer instanceof Continue) return transfer;
                                if (transfer instanceof Break) return;
                                
                            }
                        } else {
                            this.casosEjecutados.push(element)
                            const transfer = element.ejecutar(nuevoEntorno);
                            if (transfer instanceof Continue) return transfer;
                            if (transfer instanceof Break) return;
                            
                        }
                    } else{
                        this.casosEjecutados.push(element)
                        const transfer = element.ejecutar(nuevoEntorno);
                        if (transfer instanceof Continue) return transfer;
                        if (transfer instanceof Break) return;
                        return
                    }
                } catch (error) {
                    throw new Error_("Case switch, no coinciden el tipo de dato de las expresiones",this.getLinea(),this.getColumna(),TipoError.SEMANTICO) 
                }
            }
        }
    }
    // switch ( <EXPRESION> ) {
        //     <LISTA_CASOS>
        //     <DEFAULT>
        //     }
        //     |
        //     switch ( <EXPRESION> ) {
        //     <LISTA_CASOS>
        //     }
        //     |
        //     switch ( <EXPRESION> ) {
        //     <DEFAULT>
        //     }
    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""
        
        let nodoFSwitch = `n${contador.get()}`
        let nodoSwitch = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoCond = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`
        let nodoCor1 = `n${contador.get()}`
        let nodoLista = `n${contador.get()}`
        let nodoCor2 = `n${contador.get()}`
        
        resultado += `${nodoFSwitch}[label=\"FUNCION SWITCH\"];\n`
        resultado += `${nodoSwitch}[label=\"SWITCH\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodoCond}[label=\"CONDICION\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`
        resultado += `${nodoCor1}[label=\"{\"];\n`
        resultado += `${nodoLista}[label=\"CASOS EJECUTADOS\"];\n`
        resultado += `${nodoCor2}[label=\"}\"];\n`
        for(const element of this.casosEjecutados){
            let nodoCaso = `n${contador.get()}`
            resultado += `${nodoCaso}[label=\"CASO\"];\n`
            resultado += `${nodoLista}->${nodoCaso};\n`
            resultado+=element.getAST(nodoCaso)
        }

        resultado += `${anterior}->${nodoFSwitch};\n`
        resultado += `${nodoFSwitch}->${nodoSwitch};\n`
        resultado += `${nodoFSwitch}->${nodoPar1};\n`
        resultado += `${nodoFSwitch}->${nodoCond};\n`
        resultado += `${nodoFSwitch}->${nodoPar2};\n`
        resultado += `${nodoFSwitch}->${nodoCor1};\n`
        resultado += `${nodoFSwitch}->${nodoLista};\n`
        resultado += `${nodoFSwitch}->${nodoCor2};\n`

        resultado+= this.expresion.getAST(nodoCond)

        return resultado;
    }
}