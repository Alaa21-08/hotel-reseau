import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Forfaits from './pages/Forfaits';
import Footer from './components/Footer';
import Fibres from './pages/Fibres';
import Confirmation from "./pages/Confirmation";
import FibreConfirmationPage from './pages/FibreConfirmation';
import AssistanceComponent from './pages/Assistance';

const App = () => {
  const location = useLocation();

  // On cache la Navbar sur les pages "owner" ET "Forfaits"
  const hideNavbar = location.pathname.includes("owner") || location.pathname.includes("forfaits");

  return (
    <div>
      {!hideNavbar && <Navbar />}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/forfaits' element={<Forfaits />} />
          <Route path='/fibres' element={<Fibres />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/fibre-confirmation" element={<FibreConfirmationPage />} />
          <Route path="/assistance" element={<AssistanceComponent />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
