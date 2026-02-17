import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MountainsPage from './pages/MountainsPage';
import CollectionPage from './pages/CollectionPage';
import RecordPage from './pages/RecordPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/mountains" element={<MountainsPage />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/records" element={<RecordPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
