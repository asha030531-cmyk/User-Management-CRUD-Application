import React from "react";
import Create from "./Create";
import Read from "./Read";
import{BrowserRouter,Routes,Route,link} from 'react-router-dom';
import Update from "./Update";
const App = () =>{
  return(
    <div>
      <BrowserRouter>
      <link to={"/"}>home</link>
      <link to={"/about"}>about</link>
      <link to={"/Update"}>about</link>
      <Routes>
        <Route path={"/"} element={<Create />}/>
        <Route path={"/about"} element={<Read />}/>
        <Route path={"/update"} element={<Update />}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}