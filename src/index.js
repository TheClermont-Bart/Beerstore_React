import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css'
import reportWebVitals from './reportWebVitals';
import './index.css';
import Home from "./Pages/Home"
import Stores from "./Pages/Stores"

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}> </Route>
        <Route path='/stores' element={<Stores/>}> </Route>
      </Routes>
    </BrowserRouter>

  </React.StrictMode>
);

reportWebVitals();
