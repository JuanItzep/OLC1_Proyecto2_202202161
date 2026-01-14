import { Error_, TipoError } from "../Errores/Error_";
import { Resultado, TipoDato, TipoDeclaracion } from "../Expresiones/Tipos";

export class Simbolo {
    constructor(public TipoDeclaracion:TipoDeclaracion, private id:string,private valor:any,public tipoDato:TipoDato,public tipoSimbolo: TipoSimbolo,public linea:number,public columna:number){
    }
    
    public getValor() : any {
        return  this.valor
    }

    public getTipodeclaracion():string{
        return this.TipoDeclaracion
    }
    public getID():string{
        return this.id
    }
    public getVAL():string{
        if(this.valor){
            return this.valor.toString()
        }
        return "null";
    }
    public getTipoDato():string{
        return Tipoda[this.tipoDato]
    }
    public getTipoSimbolo():string{
        return this.tipoSimbolo
    }
    public getLinea():string{
        return this.linea.toString()
    }
    public getColumna():string{
        return this.columna.toString()
    }
    public setValor(v : Resultado) {
        if(v.tipoDato!=this.tipoDato)
            throw new Error_("Verificar tipos de dato en la asignación de: "+this.id,this.linea,this.columna,TipoError.SEMANTICO)
        this.valor = v;
        
    }
    
    
}
export enum TipoSimbolo{
    VARIABLE = "VAR",
    FUNCION = "fUNCION",
    METODO = "METOD",
}
const Tipoda=["Entero","Decimal","Booleano","Char","String","Nulo","VOID"]