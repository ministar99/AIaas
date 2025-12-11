import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './Home'

function App() {

  return (
    <BrowserRouter>
     <Routes>
      <Route path="/menu" element={<Home />}/>
      <Route path="/" element={<Home />}/>
     </Routes>
    </BrowserRouter>
  )
}

export default App
