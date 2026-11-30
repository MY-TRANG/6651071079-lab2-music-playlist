import { Route, Routes } from 'react-router-dom'
import DetailPage from './pages/DetailPage'
import ListPage from './pages/ListPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListPage />} />
      <Route path="/item/:id" element={<DetailPage />} />
    </Routes>
  )
}

export default App