export class Error_ {
    public descripcion:string;
    public linea:number;
    public columna:number;
    public tipo:TipoError;

    constructor(descripcion:string,linea:number,columna:number,tipo:TipoError){
        this.columna= columna;
        this.descripcion= descripcion;
        this.linea=linea;
        this.tipo= tipo;
    }

    RetornaStirng(){
        return `Error ${this.tipo}: ${this.descripcion} en linea: ${this.linea} y columna: ${this.columna}`
    }
    
    public getdescripcion() : string {
        return this.descripcion
    }
    public getlinea() : string {
        
        return this.linea.toString()
    }
    public getColumna() : string {
        return this.columna.toString()
    }
    public getTipo() : string {
        return this.tipo
    }
    
}

export enum TipoError {
    LEXICO = "Lexico",
    SINTACTICO = "Sintactico",
    SEMANTICO = "Semantico"
}
