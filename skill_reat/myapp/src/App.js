import {BrowserRouter ,Routes, Route } from "react-router-dom"
import  React from 'react';
import Contact from "./pages/contacts";
import Blogs from "./pages/Blogs";
import Home from "./pages/Home";
import NoPage from "./pages/Nopage";
import Layout from "./pages/Layout";

function App(){
  return (
    <BrowserRouter>
    <Routes>
      <Route>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} />
          </Route></Route>
    </Routes>
  </BrowserRouter>)
}
export default App;