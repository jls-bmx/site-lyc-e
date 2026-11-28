
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil';
import Passions from './pages/Passions';
import Apropos from './pages/Apropos';

function App() {
  return (
    <BrowserRouter basename="/site-lyc-e">
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/passions" element={<Passions />} />
        <Route path="/apropos" element={<Apropos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
