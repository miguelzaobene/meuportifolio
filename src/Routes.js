import { BrowserRouter, Routes, Route } from "react-router-dom";
import Capa from "./paginas/Capa";
import Menu from "./componentes/Menu";
import Rodape from "./componentes/Rodape";
import SobreMim from "./paginas/SobreMim";
import Projetos from "./paginas/Projetos";
import Habilidades from "./paginas/Habilidades";
 
function AppRoutes() {
  return (
    <BrowserRouter>
      <Menu />      
      <Routes>
        <Route path="/" element={<Capa />} />
        <Route path="/sobremim" element={<SobreMim />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/habilidades" element={<Habilidades />} />
      </Routes>
      <Rodape />
    </BrowserRouter>
  );
}
 
export default AppRoutes;