import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page/Home.jsx"

import Usereducer from './page/Usereducer.jsx';
import Store from'./page/Store.jsx'
import First from "./page/First.jsx";
import Second from './page/Second.jsx';
import Third from './page/Third.jsx';
// import Store from './page/Store.jsx';
import Sample from './page/Sample.jsx';
import Watch from './page/Watch.jsx';
function App() {
localStorage.setItem ("data","mersntstack")

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/first' element={<Home />} />
      
      <Route path='/user' element={<Usereducer/>}/>
      <Route path='/store'  element={<Store/>} />
      <Route path='/firstt' element={<First/>}/>
      <Route path='/second' element={<Second/>}/>
      <Route path='/third' element={<Third/>}/>
      <Route path='/third' element={<Third/>}/>
      <Route path='/sample' element={<Sample/>}/>
      <Route path='/watch' element={<Watch/>}/>
      {/* <Route  path='/store' element={<Store/>}/> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App;