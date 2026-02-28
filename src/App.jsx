import React from 'react';
import Navber from './Pages/Navber';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import ProductDetelis from './Pages/Home/ProductDetelis';
import Register from './Authentications/Register';
import Login from './Authentications/Login';


const App = () => {
    return (
        <div>
          <Navber/>


          <Routes>

            <Route path="/" element = {<Home/>} /> 
            <Route path="/about" element = {<About/>} /> 
            <Route path="/product-detelis/:id" element = {<ProductDetelis/>} /> 
            <Route path="/register" element = {<Register/>} /> 
            <Route path="/login" element = {<Login/>} /> 

          

          </Routes>

        </div>
    );
};

export default App;