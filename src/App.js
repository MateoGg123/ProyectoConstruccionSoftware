
import "./estilos/App/App.css"
import { Header } from "./components/Header";
import {  HashRouter, Route, Routes  } from "react-router-dom";
import { Home } from "./pages/Home";
import { Page1 } from "./pages/Page1";
import { Page2 } from "./pages/Page2";
import { Page3 } from "./pages/Page3";



function App() {

  return (
    <div className="Contenedor">
      <div className="contenido">
        <HashRouter>
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/page1" element={<Page1></Page1>}></Route>
            <Route path="/page2" element={<Page2></Page2>}></Route>
            <Route path="/page3" element={<Page3></Page3>}></Route>
          </Routes>
        </HashRouter>
      </div>
      
    </div>
    
  );
}

export default App;
