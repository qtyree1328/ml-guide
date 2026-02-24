import { HashRouter, Routes, Route } from 'react-router-dom'
import MLGuidePage from './pages/MLGuidePage'
import PapersPage from './pages/PapersPage'
import PaperDetailPage from './pages/PaperDetailPage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MLGuidePage />} />
        <Route path="/papers" element={<PapersPage />} />
        <Route path="/papers/:paperId" element={<PaperDetailPage />} />
      </Routes>
    </HashRouter>
  )
}
