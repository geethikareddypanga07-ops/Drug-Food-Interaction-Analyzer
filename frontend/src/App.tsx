import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AnalyzePage from './pages/AnalyzePage';
import HistoryPage from './pages/Historypage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/analyze" element={<AnalyzePage />} />
      <Route path="/history" element={<h1>HISTORY PAGE TEST</h1>} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}