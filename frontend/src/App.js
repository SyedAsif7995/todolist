import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import Home from './Home';
import Todos from './todos';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/todos" element={<Todos/>}/>

    </Routes>
    </BrowserRouter>
  );
}

export default App;
