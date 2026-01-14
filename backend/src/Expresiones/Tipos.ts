export type Resultado = {
    valor:any
    tipoDato:TipoDato
}

export enum TipoDato{
    ENTERO,
    DECIMAL,
    BOOLEANO,
    CHAR,
    STRING,
    NULO,
    VOID,
}

export enum TipoDeclaracion{
    LET = "Let",
    CONST="Const",
}

