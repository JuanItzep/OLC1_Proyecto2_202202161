import { Error_, TipoError } from "../Errores/Error_";
import { Resultado, TipoDato, TipoDeclaracion } from "../Expresiones/Tipos";
import { Simbolo, TipoSimbolo } from "./Simbolo";

export class Entorno {
    public simbolos: Map<string,Simbolo>
    public entornoPadre:Entorno | null
    constructor(entornoPadre:Entorno | null){
       this.entornoPadre = entornoPadre 
       this.simbolos = new Map<string,Simbolo>
    }

    guardarsimbolo(tipoDeclaracion:TipoDeclaracion,id:string,valor:any,tipoDato:TipoDato,tipoSimbolo:TipoSimbolo,linea:number,columna:number){
        const simbolo = new Simbolo(tipoDeclaracion,id,valor,tipoDato,tipoSimbolo,linea,columna)
        if (this.simbolos.has(id))
            throw new Error_("Esta simbolo ya existe",linea,columna,TipoError.SEMANTICO) 
        this.simbolos.set(id,simbolo)
    }

    actualizarsimbolo(id:string,valor:Resultado){
        //buscar en entornos padres 
        let entorno: Entorno | null = this
        while(entorno!=null){
            if (entorno.simbolos.has(id))
                break
            entorno = entorno.entornoPadre
        }
        if (!entorno)
            throw new Error_("Esta simbolo no existe",0,0,TipoError.SEMANTICO) 
        const simbolo = entorno.simbolos.get(id)
        if(simbolo){
            if(simbolo.tipoSimbolo!=TipoSimbolo.VARIABLE)
                throw new Error_("No se puede actualziar un simbolo que no sea de tipo variable",simbolo.linea,simbolo.columna,TipoError.SEMANTICO) 

            if(simbolo.TipoDeclaracion==TipoDeclaracion.CONST)
                throw new Error_("No se puede actualizar simbolo de tipo CONST",simbolo.linea,simbolo.columna,TipoError.SEMANTICO) 
            simbolo.setValor(valor)
        }
        
    }

    obtenersimbolo(id:string): Simbolo | undefined{
        let entorno: Entorno | null = this
        while(entorno!=null){
            if (entorno.simbolos.has(id))
                return entorno.simbolos.get(id)
            entorno = entorno.entornoPadre
        }
        throw new Error_("El simbolo no existe",0,0,TipoError.SEMANTICO) 

    }

    obtenerGlobal():Entorno{
        let entorno = this as Entorno
        while(entorno.entornoPadre!=null){
            entorno = entorno.entornoPadre;
        }
        return entorno; 
    }

}
