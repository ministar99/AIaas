import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Home from './Home'

function App() {
  

  return (
    <BrowserRouter>
    <Routes>
    <Route path="/todo" element={<Home />}/>
    <Route path="/" element={<Home />}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
