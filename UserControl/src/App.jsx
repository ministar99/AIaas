import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Userlist from './Userlist'
import Write from './Write'
import './App.css'

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/user" element={<Userlist />}/>
        <Route path="/write" element={<Write />}/>
        <Route path="/write/:id" element={<Write />}/>
      </Routes>
    </BrowserRouter>
  )

}

export default App
