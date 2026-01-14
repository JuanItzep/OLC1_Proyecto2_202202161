import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import ASTPage from "./Components/ASTPage";
import ErrorsPage from "./Components/ErrorsPage";
import SymbolTablePage from "./Components/SymbolTablePage";
export default function App() {
  return (
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ast" element={<ASTPage />} />
         <Route path="/tabla-simbolos" element={<SymbolTablePage />} />
          <Route path="/errores" element={<ErrorsPage />} />
          </Routes>
  );
}
