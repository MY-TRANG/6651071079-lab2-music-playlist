import { Route, Routes } from 'react-router-dom'
import ComparePage from './pages/ComparePage'
import DetailPage from './pages/DetailPage'
import ListPage from './pages/ListPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListPage />} />
      <Route path="/item/:id" element={<DetailPage />} />
      <Route path="/compare" element={<ComparePage />} />
    </Routes>
  )
}

export default App