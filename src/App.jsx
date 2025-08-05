
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Todo from './pages/Todo'
import GitHub from './pages/Github'
function App() {


  return (
    
        <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todo" element={<Todo />} />
      <Route path="/github" element={<GitHub />} />
    </Routes>
    
  )
}

export default App
