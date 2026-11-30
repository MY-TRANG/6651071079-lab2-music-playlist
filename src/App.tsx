import { Route, Routes } from 'react-router-dom'
import LanguageSwitcher from './components/LanguageSwitcher'
import ComparePage from './pages/ComparePage'
import DetailPage from './pages/DetailPage'
import ListPage from './pages/ListPage'

function App() {
  return (
    <>
      <header className="mx-auto flex max-w-7xl justify-end p-4 pb-0">
        <LanguageSwitcher />
      </header>
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/item/:id" element={<DetailPage />} />
        <Route path="/compare" element={<ComparePage />} />
      </Routes>
    </>
  )
}

export default App