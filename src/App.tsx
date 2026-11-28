
import { HashRouter, Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil';
import Passions from './pages/Passions';
import Apropos from './pages/Apropos';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/passions" element={<Passions />} />
        <Route path="/apropos" element={<Apropos />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
