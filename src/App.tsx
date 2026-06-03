import { Routes, Route } from 'react-router-dom';
import Mainboard from './pages/Mainboard';
import ListingDetail from './pages/ListingDetail';
import Admin from './pages/Admin';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Mainboard />} />
      <Route path="/angebot/:slug" element={<ListingDetail />} />
      <Route path="/admin" element={<Admin />} />
      {/* Fallback */}
      <Route path="*" element={<Mainboard />} />
    </Routes>
  );
}
