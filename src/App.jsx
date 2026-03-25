import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Book from "./pages/Book";
import Movies from "./pages/Movies";
import Layout from "./pages/Layout";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />}/>
        <Route path="/books" element={<Books />}>
          <Route path=":id" element={<Book />} />
        </Route>
        <Route path="/movies" element={<Movies />} />
      </Route>
    </Routes>
  );
}

export default App;