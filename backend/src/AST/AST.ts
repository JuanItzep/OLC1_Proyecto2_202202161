
import { Entorno } from "../Entorno/Entorno";
import { Simbolo } from "../Entorno/Simbolo";
import { Error_, TipoError } from "../Errores/Error_";
import { Ejecutar } from "../Instrucciones/Ejecutar";
import { Instruccion } from "../Instrucciones/Instruccion";
import Contador from "./Contador";
var AstDot="";
let errores : Error_[]= [];
let consola = "";
let ListaSimbolos:Simbolo[] =[]
export class AST {
    constructor(private instrucciones:Instruccion[],private lexicos:Error_[],public sintacticos:Error_[]){
    }
    interpretar(){
        consola=""
        ListaSimbolos=[];
        errores = [];
        AstDot = ""
            let contador = Contador.getInstancia()
        let cadena = "digraph ast{\n"
        cadena += "nINICIO[label=\"INICIO\"];\n"
        cadena += "nINSTRUCCIONES[label=\"INSTRUCCIONES\"];\n"
        cadena += "nINICIO->nINSTRUCCIONES;\n"
        const entornoGlobal = new Entorno(null);
        for (const instruccion of this.instrucciones) {
            try {
                if (!(instruccion instanceof Ejecutar)){
                    instruccion.ejecutar(entornoGlobal)
                    let nodo = `n${contador.get()}`
                    cadena += `${nodo}[label=\"INSTRUCCION\"];\n`
                    cadena += `nINSTRUCCIONES->${nodo};\n`
                    cadena += instruccion.getAST(nodo)
                }
                    
            } catch ( error) {
                agregarError(error as Error_)     
            }
        }
        for (const instruccion of this.instrucciones) {
            try {
                if (instruccion instanceof Ejecutar){
                    instruccion.ejecutar(entornoGlobal)
                    let nodo = `n${contador.get()}`
                    cadena += `${nodo}[label=\"INSTRUCCION\"];\n`
                    cadena += `nINSTRUCCIONES->${nodo};\n`
                    cadena += instruccion.getAST(nodo)
                }     
            } catch ( error) {
                agregarError(error as Error_)  
            }
        }
        cadena += "\n}"
        console.log(cadena)
        AstDot = cadena

            for(const errora of this.lexicos){
                try{
                    console.log(errora)
                echo(errora.RetornaStirng()) 
                } catch(error){
                    console.log(error)
                }
            }
            for(const errora of this.sintacticos){
                try{
                    echo(errora.RetornaStirng()) 
                    } catch(error){
                        console.log(error)
                    }
            }
            for(const errora of errores){
                try{
                    echo(errora.RetornaStirng()) 
                    } catch(error){
                        console.log(error)
                    }
            }

        

        return consola;
    }

    Astdot():string{
        return AstDot;
    }
    PrintLexicos(){
        console.log(this.lexicos)
    }
    CrearTablaSimbolos():string{
        console.log(ListaSimbolos)
        let resultado=`digraph G {
            node [shape=plaintext];
            
            myNode [
                label=<
                <TABLE BORDER="1" CELLBORDER="1" CELLSPACING="0">
                    <TR>
                        <TD>Tipo Declaracion</TD>
                        <TD>ID</TD>
                        <TD>Tipo Dato</TD>
                        <TD>Tipo Simbolo</TD>
                        <TD>Linea</TD>
                        <TD>Columna</TD>
                    </TR>`
        for(const simolo of ListaSimbolos){
            resultado+=` <TR>
            <TD>${simolo.getTipodeclaracion()}</TD>
            <TD>${simolo.getID()}</TD>
            <TD>${simolo.getTipoDato()}</TD>
            <TD>${simolo.getTipoSimbolo()}</TD>
            <TD>${simolo.getLinea()}</TD>
            <TD>${simolo.getColumna()}</TD>
        </TR>`
        }
        resultado+= `</TABLE>
        >];
}`
        return resultado;
    }

    CrearTablaErrores():string{
        let resultado=`digraph G {
    node [shape=plaintext];
    
    myNode [
        label=<
        <TABLE BORDER="1" CELLBORDER="1" CELLSPACING="0">
            <TR>
                <TD>Descripcion</TD>
                <TD>Linea</TD>
                <TD>Columna</TD>
                <TD>Tipo</TD>
            </TR>`
        

        for(const error of this.lexicos){
            resultado+=` <TR>
            <TD>${error.getdescripcion()}</TD>
            <TD>${error.getlinea()}</TD>
            <TD>${error.getColumna()}</TD>
            <TD>${error.getTipo()}</TD>
        </TR>`
        }

        for(const error of this.sintacticos){
            resultado+=` <TR>
            <TD>${error.getdescripcion()}</TD>
            <TD>${error.getlinea()}</TD>
            <TD>${error.getColumna()}</TD>
            <TD>${error.getTipo()}</TD>
        </TR>`
        }

        for(const error of errores){
            resultado+=` <TR>
            <TD>${error.getdescripcion()}</TD>
            <TD>${error.getlinea()}</TD>
            <TD>${error.getColumna()}</TD>
            <TD>${error.getTipo()}</TD>
        </TR>`
        }
        resultado+= `</TABLE>
        >];
}`
       return resultado; 
    }
}

export function echo(valor:any){
    try{
        const valor2=JSON.parse(`"${valor}"`);
        consola += valor2 +"\n"
    } catch(error){
        consola=""
        throw new Error_("Posible loop infinito",0,0,TipoError.SEMANTICO)
    }
    
}


export function agregarError(valor:Error_){
    errores.push(valor)
}

export function agregarsimbolo(valor:Simbolo){
    ListaSimbolos.push(valor)
}