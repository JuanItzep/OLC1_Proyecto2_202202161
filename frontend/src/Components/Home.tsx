import { useNavigate } from 'react-router-dom';
import { useState, useRef } from 'react'
import React from 'react';
import Editor, { OnMount  } from '@monaco-editor/react';
import * as monacoEditor from 'monaco-editor';


export default function Component() {
    const navigate = useNavigate();
  const [outputText, setOutputText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedOption] = useState<string | undefined>('');
  const editorRef = useRef<monacoEditor.editor.IStandaloneCodeEditor | null>(null);


  const handleSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = event.target.value;
    if (selectedOption === "Opcion 2") {
      fileInputRef.current?.click();
      console.log(`Has seleccionado: 2`);
    } else if (selectedOption === "Opcion 1") {
      if (editorRef.current?.getValue() != "") {
        saveFile("Autoguardado.ci");
      }
      editorRef.current?.setValue('');
      console.log(`Has seleccionado: 1`)
    } else if (selectedOption === "Opcion 3") {
      saveFile("OpcionGuardado.ci");
      console.log(`Has seleccionado: 3`);
    }
  };

  const handleSelect2 = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = event.target.value;
    if (selectedOption === "Opcion 2") {

        navigate('/ast');
      console.log(`Has seleccionado: 2`);
    } else if (selectedOption === "Opcion 1") {
      navigate('/errores');
      console.log(`Has seleccionado: 1`)
    } else if (selectedOption === "Opcion 3") {
      navigate('/tabla-simbolos')
      console.log(`Has seleccionado: 3`);
    }
  };
  function saveFile(filename: string) {

    const blob = new Blob([editorRef.current?.getValue()||""], { type: 'text/plain' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;

    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        if (editorRef.current){
          editorRef.current.setValue(content);
        }
        
        
      };
      reader.readAsText(file);
    }

  };

  const handleExecute = async () => {
    try {
      const text= editorRef.current?.getValue()||""
      const response = await fetch("http://localhost:4000/interpretar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ Lenguaje: text }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      
      const results = data.mensaje
      setOutputText(results);
    } catch (error) {
      console.error("Error:", error);
      setOutputText(`Error: ${error}`);
    }
  };
  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
  };


  return (

    <div className="flex flex-grow space-x-0 min-h-screen bg-gray-600 ">
      <div className='fixed  top-0 space-x-10 w-full border border-black'>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".txt, .ci"
        />

        <select id="options"
          onChange={handleSelect}
          value={selectedOption}
          className='rounded-md px-4 py-2 text-black hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500'>
          <option value="" disabled selected>Archivo</option>
          <option value="Opcion 1"  >Nuevo Archivo</option>
          <option value="Opcion 2" onClick={() => fileInputRef.current?.click()}>Abrir Archivo</option>
          <option value="Opcion 3">Guardar</option>
        </select>

        <select id="Reports"
          onChange={handleSelect2}
          value={selectedOption}
          className='rounded-md px-4 py-2 text-black hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500'>
          <option value="" disabled selected>Reportes</option>
          <option value="Opcion 1"  >Errores</option>
          <option value="Opcion 2" >AST</option>
          <option value="Opcion 3">Tabla Simbolos</option>
        </select>

        <button
          onClick={handleExecute}
          className="px-4 py-2 border-black bg-red-400 text-white rounded-md hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 "
        >
          Ejecutar
        </button>
      </div>
      <div className='fixed top-0 space-x-2'>

      </div>
      <div className="flex  items-center justify-center  p-4">
        <div className=" w-full  max-w-3xl p-8   rounded-lg ">
          <div className="mb-4">
            <textarea
              className="w-full h-11 p-2 border border-white rounded-md resize-none bg-white focus:outline-none text-center font-mono"
              value="Entrada de Lenguaje"
              readOnly
            />
          </div>
          <div className='flex   items-center justify-right p-4'>

            <div className='flex '>
              <Editor width="600px" height="70vh" defaultLanguage="javascript" defaultValue="//Escriba aqui" onMount={handleEditorDidMount}  />
            </div>

          </div>
        </div>


      </div>
      <div className="flex-grow flex items-center justify-center p-4 ">
        <div className="w-full h-full max-w-3xl p-8  rounded-lg ">
          <div className="mb-4">
            <textarea
              className="w-full h-11 p-2 border border-white rounded-md resize-none bg-white focus:outline-none text-center font-mono"
              value="Salida de Lenguaje"
              readOnly
            />
          </div>
          <div className="mb-4 h-5/6">
            <textarea
              className="w-full h-full p-2 border border-gray-300 rounded-md resize-none bg-white focus:outline-none"
              value={outputText}
              readOnly
              placeholder="Consola de salida"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

