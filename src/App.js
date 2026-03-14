import React from "react"; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./compontets/Home";
import Navbar from "./compontets/Navbar";
import Blogs from "./compontets/Fragment";
import Board from "./TicTacGame/Board";
import Products from "./Products/Products";
import MoveDots from "./Choose/MoveDot"
import Accordian from "./25projects/accordian"

function App() {
  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="fragment" element={<Blogs />} />
        <Route path="game" element={<Board />} />
        <Route path="products" element={<Products />} />
        <Route path="move" element={<MoveDots />} />
        <Route path="accordian" element={<Accordian />} />
      </Routes>
    </Router>

    </>
  );
}

export default App;
