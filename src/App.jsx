import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/home/nav/Nav";
import Content from "./components/home/content/Content";
import Appoint from "./components/home/appoint/Appoint";
import "./index.css"


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Nav />

        <Routes>
          <Route path="/" element={<Content />} />
          <Route path="/Appoint" element={<Appoint />}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
