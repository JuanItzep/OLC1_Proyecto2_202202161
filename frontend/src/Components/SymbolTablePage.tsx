import React, { useEffect, useState } from 'react';
import { Graphviz } from 'graphviz-react'; 

export default function Component() {
  const [dot, setDot] = useState('');

  useEffect(() => {
    
    const fetchDot = async () => {
      try {
        const response = await fetch("http://localhost:4000/getTablaSimbolos"); 
        
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const results = data.DOTSYMB; 
        console.log(results);
        setDot(results); 
      } catch (error) {
        console.error("Error fetching DOT data:", error);
      }
    };

    fetchDot();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Tabla Simbolos AST 202202161</h1>
      <div className="w-full h-[80vh] border border-gray-300  overflow-auto"> 
        {dot &&(<Graphviz 
          dot={dot} 
          options={{ width: 800, height: 600 }} 
        />)}
      </div>
    </div>
  );
}