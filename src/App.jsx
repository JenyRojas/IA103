import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Investigacion from './pages/Investigacion';
import Divulgacion from './pages/Divulgacion';
import Intereses from './pages/Intereses';
import VidaCotidiana from './pages/VidaCotidiana';
import Contacto from './pages/Contacto';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/investigacion" element={<Investigacion />} />
            <Route path="/divulgacion" element={<Divulgacion />} />
            <Route path="/intereses" element={<Intereses />} />
            <Route path="/vida-cotidiana" element={<VidaCotidiana />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;