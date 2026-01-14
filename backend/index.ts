import { Request,Response } from "express"
import express from "express"
import cors from "cors" 
import { AST } from "./src/AST/AST"
import { Error_ } from "./src/Errores/Error_"



const app = express()
app.use(cors())
app.use(express.json())
const port = 4000
let astDot:string
let errorsDot:string
let simbolosDot:string
app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})

app.post('/interpretar', (req:Request, res:Response) => {
  
  
  
  const parametro = req.body["Lenguaje"]
  console.log(parametro)
  const gramatica = require("../Gramatica/gramatica.js")
    let ast:AST =gramatica.parse(parametro) // Retorno de init
    console.log(ast)
    const retorno =  ast.interpretar()
    try{
      astDot= ast.Astdot()

    } catch(error){
      console.log(error)
    }
    try{

    errorsDot= ast.CrearTablaErrores()

    } catch(error){
      console.log(error)
    }
    try{
    simbolosDot= ast.CrearTablaSimbolos()
    } catch(error){
      console.log(error)
    }
  // console.log(ast)
  // const retorno =  ast.interpretar()
  res.json({"mensaje":retorno})
  
})

app.get('/getAst',(req:Request,res:Response)=>{
  res.json({"ASTDOT":astDot})
})

app.get('/getTablaErrorres',(req:Request,res:Response)=>{
  res.json({"DOTER":errorsDot})
})

app.get('/getTablaSimbolos',(req:Request,res:Response)=>{
  res.json({"DOTSYMB":simbolosDot})
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
