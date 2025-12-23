import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  return (
    <Router basename="/my-react-app/">
      <div className="App">
        <Routes>
          <Route path="/my-react-app/" element={<LandingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;