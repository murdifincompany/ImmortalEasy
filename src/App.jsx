import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DraftCoach from './pages/DraftCoach';
import LiveCoach from './pages/LiveCoach';
import MatchReview from './pages/MatchReview';
import Library from './pages/Library';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="draft-coach" element={<DraftCoach />} />
          <Route path="live-coach" element={<LiveCoach />} />
          <Route path="match-review" element={<MatchReview />} />
          <Route path="library" element={<Library />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
