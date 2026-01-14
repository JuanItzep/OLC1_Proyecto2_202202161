%{
        const { AST } = require("../dist/src/AST/AST");
        const { Basico } = require("../dist/src/Expresiones/Basico");
        const { llamada } = require("../dist/src/Expresiones/llamada");
        const { Ternario } = require("../dist/src/Expresiones/Ternario");
        const { TipoDato,TipoDeclaracion } = require("../dist/src/Expresiones/Tipos");
        const { Aritmetica,OpAritmetico } = require("../dist/src/Expresiones/Aritmetica");
        const { Relacional,OperadorRelacional } = require("../dist/src/Expresiones/Relacional");
        const { Logico ,OperadorLogico } = require("../dist/src/Expresiones/Logicos");
        const { Echo } = require("../dist/src/Instrucciones/Echo");
        const { DeclaracionVariable } = require("../dist/src/Instrucciones/DeclaracionVariable");
        const { Acceso  } = require("../dist/src/Expresiones/Acceso");
        const { AsignacionVariable } = require("../dist/src/Instrucciones/AsignacionVariable");
        const { Fn_if } = require("../dist/src/Instrucciones/Control/If");
        const { Bloque } = require("../dist/src/Instrucciones/Bloque");
        const { Incremento } = require("../dist/src/Instrucciones/Incremento");
        const { Decremento } = require("../dist/src/Instrucciones/Decremento");
        const { Fn_switch } = require("../dist/src/Instrucciones/Control/Switch");
        const { cases } = require("../dist/src/Instrucciones/Control/Case");
        const { Break } = require("../dist/src/Instrucciones/Control/Break");
        const { Fn_While } = require("../dist/src/Instrucciones/Ciclos/While");
        const { Fn_for} = require("../dist/src/Instrucciones/Ciclos/For");
        const { Fn_doUntil} = require("../dist/src/Instrucciones/Ciclos/DoUntil");
        const { Fn_loop} = require("../dist/src/Instrucciones/Ciclos/Loop");
        const { Continue } = require("../dist/src/Instrucciones/Control/Continue");
        const { Return } = require("../dist/src/Instrucciones/Control/Return");
        const { Ejecutar } = require("../dist/src/Instrucciones/Ejecutar");
        const { Argumento } = require("../dist/src/Instrucciones/Funciones/Argumento");
        const { Llamada } = require("../dist/src/Instrucciones/Funciones/Llamada");
        const { Funcion } = require("../dist/src/Instrucciones/Funciones/Funcion");
        const { TipoSimbolo } = require("../dist/src/Entorno/Simbolo");
        const { Error_, TipoError  } = require("../dist/src/Errores/Error_");

  let  ErroresLexicos= []
  let ErroresSintacticos=[]

%}

%lex

%options case-insensitive

%%





 
 

//palabras clave
"if"                    return 'IF';
"let"                   return 'LET';
"const"                 return 'CONST';
"int"                   return 'VINT';
"double"                return 'VDOUBLE';
"bool"                  return 'VBOOL';
"char"                  return 'VCHAR';
"string"                return 'VSTRING'
"null"                  return 'NULL';
"cast"                  return 'CAST';
"as"                    return 'AS';
"new"                   return 'NEW';
"vector"                return 'VECTOR';
"else"                  return 'ELSE';
"switch"                return 'SWITCH';
"case"                  return 'CASE';
"default"               return 'DEFAULT';
"while"                 return 'WHILE'
"for"                   return 'FOR';
"do"                    return 'DO';
"until"                 return 'UNTIL';
"loop"                  return 'LOOP';
"return"                return 'RETURN';
"break"                 return 'BREAK';
"continue"              return 'CONTINUE';
"function"              return 'FUNCTION';
"void"                  return 'VOID';
"llamada"               return 'LLAMADA';
"echo"                  return 'ECHO';
"lower"                 return 'LOWER';
"upper"                 return 'UPPER';
"round"                 return 'ROUND';
"length"                return 'LENGTH';
"truncate"              return 'TRUNCATE';
"is"                    return 'IS';
"tostring"              return 'TOSTRING';
"tochararray"           return 'TOCHARRAY';
"reverse"               return 'REVERSE';
"max"                   return 'MAX';
"min"                   return 'MIN';
"sum"                   return 'SUM';
"average"               return 'AVERAGE';
"ejecutar"              ;return 'EJECUTAR';
//Operadores relacionales
"=="                    return 'IGUALDAD';
"!="                    return 'DIFERENCIA';
"<="                    return 'MENORIGUAL';
"<"                     return 'MENOR';
">="                    return 'MAYORIGUAL';
">"                     return 'MAYOR';

// otros
":"                     return 'DP';
"("                     return 'PAR1';
")"                     return 'PAR2'; 
"{"                     return 'LLAVE1';
"}"                     return 'LLAVE2';
";"                     return 'PYC';
","                     return 'COMA';
"="                     return 'IGUAL'
"["                     return 'COR1';
"]"                     return 'COR2';

\/\*[^]*\*\/       {return null;}
//operadores aritmeticas

"+"                     return 'MAS';
"-"                     return 'RESTA';
"*"                     return 'PRODUCTO';
\/\/[^\n]*              {return null;}
"/"                     return 'DIV';
";"                     return 'PYC';
"^"                     return 'POTENCIA';
"$"                     return 'RAIZ';
"%"                     return 'MODULO';



//operadores logicos
\|\|                    return 'OR';
"&&"                    return 'AND';
"!"                     return 'NOT';


//tipos de dato
"true"                  return 'TRUE';
"false"                 return 'FALSE';

\'[^]\'|\'\\n\'|\'\\\'|\'\"\'|\'\\t\' {yytext = yytext.substr(1,yyleng-2); return 'CHAR';}
[0-9]+("."[0-9]+)\b     return 'DOUBLE';
[0-9]+\b                 return 'ENTERO';
[a-z][a-z0-9_]*         return "ID";
\"[^\"]*\"				{ yytext = yytext.substr(1,yyleng-2); return 'CADENA'; };




[\ \r\t\f\t]+           {}
[\ \n]                  {}

<<EOF>>                 return 'EOF';


.					   {

ErroresLexicos.push(new Error_("El caracter: '"+yytext+"' no pertenece al lenguaje",yylloc.first_line,yylloc.first_column,TipoError.LEXICO));
                        }
/lex

// precedencia
%left 'OR'
%left 'AND'
%right 'TERNARIO'
%right 'NOT'
%left 'IGUALDAD','DIFERENCIA', 'MAYOR', 'MAYORIGUAL', 'MENOR', 'MENORIGUAL'
%left 'MAS','RESTA'
%left 'PRODUCTO','DIV','MODULO'
%nonassoc 'POTENCIA','RAIZ'
%right 'UNARIO'

// simbolo inicial
%start inicio

%%

inicio : globales EOF       {return  new AST($1,ErroresLexicos,ErroresSintacticos)} 
        |EOF                    {return new AST([],ErroresLexicos,ErroresSintacticos);}         
;

globales
    : globales global           {  $1.push($2); $$ = $1;}
    | global                        { $$ = [$1];}
;


instrucciones : instrucciones instruccion   {$1.push($2); $$=$1;}
              | instruccion                 {$$=[$1];}
              
;

global
    : funcion                 {$$=$1}
    | declaracion PYC               {$$ = $1}
    | fn_ejec PYC                   {$$= $1}
    |error              {ErroresSintacticos.push(new Error_("Error sintactico en declaracion, ejecucion o funcion global "+yytext,@1.first_line,@1.first_column,TipoError.SINTACTICO))}
;


instrucciones2: instrucciones2 instruccion {$1.push($2); $$=$1;}
                | instruccion                   {$$=[$1];}
;

instruccion:echo PYC                  {$$=$1;} 
                | declaracion PYC       {$$=$1;}
                | asignacion PYC        {$$=$1;}
                | fn_if                 {$$=$1;}
                | incremento PYC        {$$=$1;}
                | decremento PYC        {$$=$1;}
                | fn_break PYC          {$$ = $1;}
                | fn_switch             {$$=$1;}
                | fn_while              {$$=$1;}
                | fn_for                {$$=$1;}
                | fn_do_until PYC        {$$=$1;}
                | fn_loop                {$$=$1;}
                | fn_continue  PYC          {$$=$1;}
                | fn_return  PYC           {$$=$1;}
                | llamada PYC         {$$=$1;} 
                | error   PYC           {ErroresSintacticos.push(new Error_("Token erroneo en una de las instrucciones "+yytext,@1.first_line,@1.first_column,TipoError.SINTACTICO))}     
;



incremento: ID MAS MAS { $$ = new Incremento($1,@1.first_line,@1.first_column)}
;

decremento: ID RESTA RESTA { $$ = new Decremento($1,@1.first_line,@1.first_column)}
;

expresion : RESTA expresion %prec UNARIO    {$$ = new Aritmetica(new Basico("0",TipoDato.ENTERO,0,0),$2,OpAritmetico.NEGACION,@1.first_line, @1.first_column);}
          | expresion MAS expresion         {$$ = new Aritmetica($1,$3,OpAritmetico.SUMA,@1.first_line, @1.first_column);}
          | expresion RESTA expresion       {$$ = new Aritmetica($1,$3,OpAritmetico.RESTA,@1.first_line, @1.first_column);}
          | expresion PRODUCTO expresion    {$$ = new Aritmetica($1,$3,OpAritmetico.PRODUCTO,@1.first_line, @1.first_column);}
          | expresion DIV expresion         {$$ = new Aritmetica($1,$3,OpAritmetico.DIVISION,@1.first_line, @1.first_column);}    
          | expresion POTENCIA expresion    {$$ = new Aritmetica($1,$3,OpAritmetico.POTENCIA,@1.first_line, @1.first_column);}
          | expresion RAIZ expresion        {$$ = new Aritmetica($1,$3,OpAritmetico.RAIZ,@1.first_line, @1.first_column);}
          | expresion MODULO expresion      {$$ = new Aritmetica($1,$3,OpAritmetico.MODULO,@1.first_line, @1.first_column);}      
          | PAR1 expresion PAR2             {$$=$2}
          | relacionales                    {$$=$1}
         | logicos                         {$$=$1}
          | ENTERO                          {$$=new Basico($1,TipoDato.ENTERO,@1.first_line, @1.first_column);}
          | DOUBLE                          {$$=new Basico($1,TipoDato.DECIMAL,@1.first_line, @1.first_column);}
          | TRUE                            {$$=new Basico($1,TipoDato.BOOLEANO,@1.first_line, @1.first_column);}
          | FALSE                           {$$=new Basico($1,TipoDato.BOOLEANO,@1.first_line, @1.first_column);}
          | CHAR                            {$$=new Basico($1,TipoDato.CHAR,@1.first_line, @1.first_column);}
          | CADENA                          {$$=new Basico($1,TipoDato.STRING,@1.first_line, @1.first_column);}
          | ID                              { $$ = new Acceso($1,@1.first_line,@1.first_column)}
          | NULL                            {$$=new Basico($1,TipoDato.NULO,@1.first_line, @1.first_column);}
          | ternario                        {$$=$1}
          | llamada                         {$$=new llamada($1,@1.first_line,@1.first_column)}
          ;

ternario: IF PAR1 condicion PAR2 expresion DP expresion %prec TERNARIO {$$= new Ternario($3,$5,$7,@1.first_line,@1.first_column);}
;
condicion: expresion          {$$=$1}
;

relacionales: expresion IGUALDAD expresion      {$$ = new Relacional($1,$3,OperadorRelacional.IGUALDAD,@1.first_line, @1.first_column);}  
            | expresion DIFERENCIA expresion    {$$ = new Relacional($1,$3,OperadorRelacional.DISTINTO,@1.first_line, @1.first_column);} 
            | expresion MENOR expresion         {$$ = new Relacional($1,$3,OperadorRelacional.MENOR,@1.first_line, @1.first_column);} 
            | expresion MENORIGUAL expresion    {$$ = new Relacional($1,$3,OperadorRelacional.MENORIGUAL,@1.first_line, @1.first_column);} 
            | expresion MAYOR expresion         {$$ = new Relacional($1,$3,OperadorRelacional.MAYOR,@1.first_line, @1.first_column);} 
            | expresion MAYORIGUAL expresion    {$$ = new Relacional($1,$3,OperadorRelacional.MAYORIGUAL,@1.first_line, @1.first_column);} 
;

logicos: expresion OR expresion                 {$$ = new Logico($1,$3,OperadorLogico.OR,@1.first_line, @1.first_column);}                 
        | expresion AND expresion               {$$ = new Logico($1,$3,OperadorLogico.AND,@1.first_line, @1.first_column);} 
        | NOT expresion                 {$$ = new Logico($2,new Basico("true",TipoDato.BOOLEANO,0,0),OperadorLogico.NOT,@1.first_line, @1.first_column);} 
;


echo: ECHO expresion                    { $$ = new Echo($2,@1.first_line,@1.first_column);}
;

//Declaraciones
//Tipo de datos
tipo_datos 
    : VINT                              { $$ = TipoDato.ENTERO;}
    | VDOUBLE                          { $$ = TipoDato.DECIMAL;}
    | VSTRING                          { $$ = TipoDato.STRING;}
    | VBOOL                            { $$ = TipoDato.BOOLEANO;}
    | VCHAR                            { $$ = TipoDato.CHAR;}
;
//vairables
declaracion
        : LET identificadores DP tipo_datos     { $$ = new DeclaracionVariable(TipoDeclaracion.LET,$4,$2,null,@1.first_line,@1.first_column)}
        | LET identificadores DP tipo_datos IGUAL expresion     { $$ = new DeclaracionVariable(TipoDeclaracion.LET,$4,$2,$6,@1.first_line,@1.first_column)}
        | CONST identificadores DP tipo_datos                   { $$ = new DeclaracionVariable(TipoDeclaracion.CONST,$4,$2,null,@1.first_line,@1.first_column)} 
        | CONST identificadores DP tipo_datos IGUAL expresion   { $$ = new DeclaracionVariable(TipoDeclaracion.CONST,$4,$2,$6,@1.first_line,@1.first_column)}
;

identificadores : identificadores COMA ID            {$1.push($3); $$=$1;}
                | ID                                 {$$=[$1];}
;

//asignacion de variables
asignacion: ID IGUAL expresion                       {$$= new AsignacionVariable($1,$3,@1.first_line,@1.first_column)}           
;

//funcion if para funciones 

fn_if
    : IF PAR1 expresion PAR2 bloque                 { $$ = new Fn_if($3,$5,null,@1.first_line,@1.first_column); }
    | IF PAR1 expresion PAR2 bloque ELSE bloque     { $$ = new Fn_if($3,$5,$7,@1.first_line,@1.first_column); }
    | IF PAR1 expresion PAR2 bloque ELSE fn_if      { $$ = new Fn_if($3,$5,$7,@1.first_line,@1.first_column); }
;

bloque
    : LLAVE1 instrucciones LLAVE2   { $$ = new Bloque($2,@1.first_line,@1.first_column); }
;


//funciones transferencia

fn_break
    : BREAK                                         { $$ = new Break(@1.first_line,@1.first_column);}
;

fn_continue:
        CONTINUE                        {$$= new Continue(@1.first_line,@1.first_column)}
;

fn_return:
        RETURN                          {$$= new Return(new Basico("null",TipoDato.NULO,@1.first_line, @1.first_column),@1.first_line,@1.first_column)}
        |RETURN expresion               {$$= new Return($2,@1.first_line,@1.first_column)}
;


//swtich que no esta dentro de ciclos

fn_switch:
        SWITCH PAR1 expresion PAR2 LLAVE1 listacasos LLAVE2         { $$ = new Fn_switch($3,$6,@1.first_line,@1.first_column);}

;

listacasos: listacasos casos             {$1.push($2); $$=$1;}
        | casos                         {$$=[$1];}    
;

casos: caseS                               {$$=$1;}     
        | defaultS                         {$$=$1;}
;
caseS: CASE expresion DP instrucciones2   { $$ = new cases($2,$4,@1.first_line,@1.first_column); }
;


defaultS: DEFAULT DP instrucciones2       { $$ = new cases(null,$3,@1.first_line,@1.first_column); }
;


//while 

fn_while
    : WHILE PAR1 expresion PAR2 bloque              { $$ = new Fn_While($3,$5,@1.first_line,@1.first_column);}
;

//for
fn_for:
        FOR PAR1 variable_control PYC expresion PYC actualizacion PAR2 bloque  {$$= new Fn_for($3,$5,$7,$9,@1.first_line,@1.first_column);} 
;

variable_control: declaracion   {$$=$1;}
                | asignacion    {$$=$1;}
;

actualizacion : incremento                      {$$=$1;}
                | decremento                    {$$=$1;}
;

//do until

fn_do_until:
        DO bloque UNTIL PAR1 expresion PAR2  {$$= new Fn_doUntil($2,$5,@1.first_line,@1.first_column);}
;
//loop
fn_loop:
        LOOP bloque            {$$= new Fn_loop($2,@1.first_line,@1.first_column);}
;

//funciones 

funcion:
        FUNCTION tipo_datos ID PAR1 parametros PAR2 bloque             {$$ = new Funcion($2,$3,$5,$7,TipoSimbolo.FUNCION,@1.first_line,@1.first_column);}
        | FUNCTION tipo_datos ID PAR1  PAR2 bloque             {$$ = new Funcion($2,$3,[],$6,TipoSimbolo.FUNCION,@1.first_line,@1.first_column);}
        | FUNCTION VOID ID PAR1  PAR2 bloque                 {$$ = new Funcion(TipoDato.VOID,$3,[],$6,TipoSimbolo.METODO,@1.first_line,@1.first_column);}
        | FUNCTION VOID ID PAR1 parametros PAR2 bloque          {$$ = new Funcion(TipoDato.VOID,$3,$5,$7,TipoSimbolo.METODO,@1.first_line,@1.first_column);}
;

parametros: parametros COMA parametro        {$1.push($3); $$=$1;}  
        | parametro                     {$$=[$1];}
;

parametro: ID DP tipo_datos IGUAL expresion     { $$ = new DeclaracionVariable(TipoDeclaracion.LET,$3,[$1],$5,@1.first_line,@1.first_column)}
        | ID DP tipo_datos                      { $$ = new DeclaracionVariable(TipoDeclaracion.LET,$3,[$1],null,@1.first_line,@1.first_column)}
;

llamada:ID PAR1 PAR2                          {$$=  new Llamada($1,[])}      
        | ID PAR1 parametros2 PAR2                 {$$ = new Llamada($1,$3)}
;

parametros2: parametros2 COMA parametro2             {$1.push($3); $$=$1;} 
        | parametro2                            {$$=[$1];}
;

parametro2: ID  IGUAL expresion                 {$$= new Argumento($1,$3)}
;

fn_ejec
    : EJECUTAR llamada                                       {$$ = new Ejecutar($2,@1.first_line,@1.first_column)}
;


