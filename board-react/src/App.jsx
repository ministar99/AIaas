import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Home.jsx'
import Signup from './Signup'
import Login from './Login'
import Board from './Board'
import View from './View'


function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/signup' element={<Signup />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/board' element={<Board />}/>
        <Route path='/view/:id' element={<View />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
