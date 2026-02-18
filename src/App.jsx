import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import EvenOdd from './pages/EvenOdd'
import AdditionSubtraction from './pages/AdditionSubtraction'
import MultiplicationDivision from './pages/MultiplicationDivision'
import VerticalCalculation from './pages/VerticalCalculation'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/even-odd" element={<EvenOdd />} />
      <Route path="/addition-subtraction" element={<AdditionSubtraction />} />
      <Route path="/multiplication-division" element={<MultiplicationDivision />} />
      <Route path="/vertical-calculation" element={<VerticalCalculation />} />
    </Routes>
  )
}

export default App

