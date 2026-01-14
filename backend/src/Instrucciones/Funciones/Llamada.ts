import Contador from "../../AST/Contador";
import { Entorno } from "../../Entorno/Entorno";
import { TipoSimbolo } from "../../Entorno/Simbolo";
import { TipoDato } from "../../Expresiones/Tipos";
import { Return } from "../Control/Return";
import { Instruccion } from "../Instruccion";
import { Argumento } from "./Argumento";
import { Funcion } from "./Funcion";

export class Llamada extends Instruccion{
    constructor(public id:string, public argumentos :Argumento[], linea:number,column:number){
        super(linea,column)
    };
    public ejecutar(entorno: Entorno) {
        const global = entorno.obtenerGlobal()
        const simbolo = global.simbolos.get(this.id)
        if(!simbolo) throw new Error("La función no existe: ")
        if(simbolo.tipoSimbolo==TipoSimbolo.VARIABLE) throw new Error("Id accedido como funcion no es una funcion")
        const funcion = simbolo.getValor() as Funcion;
        const nuevoEntorno = new Entorno(entorno)
        //Creación de parametros
        for (const parametro of funcion.parametros) {
                parametro.ejecutar(nuevoEntorno)
        }
        // Asignación de argumentos a los parametros
        for (const argumento of this.argumentos) {
            if (funcion.parametros.find((parametro,index)=>parametro.ids[0]==argumento.id)) {
                argumento.setEntorno(nuevoEntorno)//Entorno para buscar el parametro
                argumento.ejecutar(entorno) // Entorno para la expresion
                    // arugmento -> parametro = resultado
            }
        }
        const retorno = funcion.instrucciones.ejecutar(nuevoEntorno) 
 
        if (retorno instanceof Return){
            //si es de tipo funcion

            if(simbolo.tipoSimbolo==TipoSimbolo.FUNCION){
                if(simbolo.tipoDato!=retorno.valor.tipoDato)
                    throw new Error(`No se puede retornar valor '${retorno.valor.valor}' por ser diferente al tipo en la funcion:  '${funcion.id}'`)
                return retorno.valor
            }//si es un metodo
            if(simbolo.tipoSimbolo==TipoSimbolo.METODO){
            }
        } else{ 
            if(simbolo.tipoSimbolo==TipoSimbolo.FUNCION){
                throw new Error(`funcion: '${funcion.id}' debe retornar un valor`)
            }
        }

    }
    
//     <ID> ( <PARAMETROS_2> )
// | <ID> ( )

    public getAST(anterior: string): string {
        let contador = Contador.getInstancia()
        let resultado = ""

        let nodoLlamada = `n${contador.get()}`
        let nodoIDfuncion = `n${contador.get()}`
        let nodoIDS = `n${contador.get()}`
        let nodoPar1 = `n${contador.get()}`
        let nodoArgumentos = `n${contador.get()}`
        let nodoPar2 = `n${contador.get()}`

        resultado += `${nodoLlamada}[label=\"LLAMADA\"];\n`
        resultado += `${nodoIDfuncion}[label=\"FUNCION\"];\n`
        resultado += `${nodoIDS}[label=\"${this.id}\"];\n`
        resultado += `${nodoPar1}[label=\"(\"];\n`
        resultado += `${nodoArgumentos}[label=\"ARGUMENTOS\"];\n`
        resultado += `${nodoPar2}[label=\")\"];\n`

        resultado += `${anterior}->${nodoLlamada};\n`
        resultado += `${nodoLlamada}->${nodoIDfuncion};\n`
        resultado += `${nodoIDfuncion}->${nodoIDS};\n`
        resultado += `${nodoLlamada}->${nodoPar1};\n`
        resultado += `${nodoLlamada}->${nodoArgumentos};\n`
        resultado += `${nodoLlamada}->${nodoPar2};\n`

        for(const argumento of this.argumentos){
            let nodoparametro = `n${contador.get()}`
            resultado += `${nodoparametro}[label=\"PARAMETRO\"];\n`
            resultado += `${nodoArgumentos}->${nodoparametro};\n`
            resultado+= argumento.getAST(nodoparametro)
        }

        return resultado;
    }
}
